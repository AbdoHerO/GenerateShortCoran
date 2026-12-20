// h3097 «لو يعلم المار بين يدي المصلي ماذا عليه، لكان أن يقف أربعين خيرًا له من أن يمر بين يديه» (Abu Juhaym; al-Bukhari &
// Muslim) : STORY EPISODE for a SAYING (an everyday situation, no named people, no claimed historical event). Built only
// from the hadith and its HadeethEnc explanation: «المصلي واقف بين يدي ربه يناجيه … فإذا مرَّ بين يديه … مارٌّ قطع هذه المناجاة
// وشوّش عليه عبادته … لفضل أن يقف مكانه الآماد الطويلة على أن يمر بين يدي المصلي، مما يوجب الحذر من ذلك» (+ benefits: «المرور
// بينه وبينها إذا كان له سُتْرة» : a staff planted before him; «أن الأولى للمصلي أن لا يصلي في طرق الناس»: he prays in a quiet
// mosque courtyard, not in a street). One late afternoon in a mosque courtyard (no green dome; a generic stone mosque):
//   0 cover  seen from behind: a man standing in prayer on his reed mat, his staff planted before him; from the left another
//            man with a water jug stops short, one foot raised, just before the space between them
//   1 hook   the courtyard from above (arcades, the prayer hall, doves); the man in green walks in with his mat and staff
//   2 «عن أبي جهيم …» side view: he plants his staff before him, unrolls the mat, raises his hands (takbir), stands in prayer
//   3 «لو يعلم المار بين يدي المصلي» the man with the jug comes in from the left in a hurry, crossing the courtyard
//   4 «ماذا عليه» close on his feet: the foot stops in the air at the edge of the mat; he sees the man (bowing), steps back
//   5 «لكان أن يقف أربعين خيرا له» he sets his jug down and stands waiting, hands folded; the man goes down in prostration
//   6 «من أن يمر بين يديه» side view: the space between the man and his staff stays empty; the one waiting stands beyond it
//   7 «قال أبو النضر …» wide: the light warms, the shadows grow; the final sitting, the greeting of peace right and left
//   8 the prayer is over: he takes up his jug, a hand on his chest, and goes on his way; the camera rises (pages, source)
// The man who prays is an ordinary man (green robe, white cap, black beard): never the Prophet ﷺ, no light or sign on him;
// nobody leads him (he prays alone). Nothing for Allah (no light from the sky, no sign): «بين يدي ربه» stays words only.
// Nothing of the unseen; the sin is never pictured. Faceless adult men only (the back view has no face by construction).
// The man who waits = rust robe, cream cloak, saffron turban, greying beard, a clay jug. No text here: every string comes
// from render_data.
const W = 1080, H = 1920;
let K, D, BUF, BUFX;
const ANCH = {}, A = {};

// ------------------------------------------------------------------ characters
const LK = {
  PR: { skin: '#c49a76', beard: '#20160e', robe: '#3d6b4f', wrap: '#f7f2e6', wrapStyle: 'cap', trousers: '#2b4636' },
  PA: { skin: '#ad7f5a', beard: '#6e5e50', robe: '#a35e36', robe2: '#e2cfa6', cloak: true, wrap: '#e7b85c', wrapStyle: 'turban', trousers: '#5a3a26' },
  S1: { skin: '#b88a66', beard: '#8a8378', robe: '#d8ccb4', wrap: '#fbf8f0', wrapStyle: 'turban', trousers: '#6a5a48' },
  S2: { skin: '#a87c5a', beard: '#2a2018', robe: '#5a6a80', wrap: '#ece4d2', wrapStyle: 'cap', trousers: '#3a4250' },
};
const JUG = '#b5683e', MAT = '#c9a463', MATD = '#9a7840', STAFF = '#6a4529';

// ------------------------------------------------------------------ light: late afternoon -> golden (sun on the right)
const PB = { top: '#5c8fcc', mid: '#9dbfe0', low: '#efdcbc', hor: '#f6dcae', sunX: 0.9, sunY: 0.18, sunA: 0.7, grade: '#ffe6c4', gradeA: 0.12,
  stone: '#e0c9a4', stoneL: '#f2dfbd', stoneD: '#b89a72', floor: '#d9c19a', floorD: '#c2a67c', shadeA: 0.32, rim: '#ffdca6', rimA: 0.6,
  key: '#fff0d2', keyA: 0.2, glowC: '#ffd28e', glowA: 0.1, dust: 0.18, cloudA: 0.75 };
const PG = { ...PB, top: '#4f74b4', mid: '#b4a8a0', low: '#f4c894', hor: '#ffc27e', sunX: 0.96, sunY: 0.26, sunA: 0.85, grade: '#ffcf9a',
  gradeA: 0.22, stone: '#e6c49a', stoneL: '#f8dcb2', stoneD: '#b28a62', floor: '#dcb88c', floorD: '#bd9870', shadeA: 0.4, rim: '#ffc07a',
  rimA: 0.78, key: '#ffd8a4', keyA: 0.22, glowC: '#ffb870', glowA: 0.16, dust: 0.26 };
const palAt = (t) => K.palAt(t, [[0, PB], [30, PB], [50, PG], [70, PG]]);
const lightOf = (P, o = {}) => ({ dir: o.dir ?? 1, rim: P.rim, rimA: (o.rimA ?? P.rimA) * (o.shade ? 0.4 : 1), key: P.key, keyA: P.keyA * (o.shade ? 0.4 : 1),
  amb: o.shade ? '#3a2a40' : '#ffe8c4', ambA: o.shade ? 0.22 : 0.04, shadow: '#24182a', tex: 0.12 });

// ------------------------------------------------------------------ helpers
const io = (t, a, b) => K.ease.inOutSine(K.prog(t, a, b));
const pulse = (t, a, b, c, d) => io(t, a, b) * (1 - io(t, c, d));
const kf = (t, k, e) => K.keys(t, k, e || K.ease.inOutSine);
const mixP = (p, q, u) => [K.lerp(p[0], q[0], u), K.lerp(p[1], q[1], u)];
const breathe = (t, ph = 0) => 0.006 * Math.sin(t * 1.9 + ph);
const REST = [[-0.02, -0.5], [0.02, -0.49]];
const CHEST = [0.065, -0.66];
const FOLDF = [[0.06, -0.52], [0.08, -0.52]];          // hands folded before him (waiting)
function lerpPose(a, b, u) {
  if (u <= 0) return a; if (u >= 1) return b;
  return { ...b, hip: mixP(a.hip, b.hip, u), lean: K.lerp(a.lean || 0, b.lean || 0, u), headTilt: K.lerp(a.headTilt || 0, b.headTilt || 0, u),
    feet: a.feet.map((f, i) => [K.lerp(f[0], b.feet[i][0], u), K.lerp(f[1], b.feet[i][1], u), K.lerp(f[2] || 0, b.feet[i][2] || 0, u)]),
    hands: a.hands.map((h, i) => mixP(h, b.hands[i], u)), sway: 0, ph: b.ph ?? a.ph };
}

// ------------------------------------------------------------------ the prayer timeline (one man, praying alone)
const TK = 10.6;                                   // the opening takbir
const RK = 21.8, RU = 24.0;                        // bowing / rising
const SJ1 = 26.6, SU1 = 28.8, SJ2 = 30.0, SU2 = 34.0, QM = 35.6;   // prostration, sitting, prostration, sitting, up for the next rak'a
const TS = 37.4;                                   // (after the cut) the final sitting
const SR = 42.6, SL = 43.7;                        // the greeting of peace: right, then left
const EARS = [[0.05, -0.9], [0.08, -0.9]], CHEST2 = [[0.08, -0.62], [0.1, -0.63]], KNEES = [[0.1, -0.3], [0.12, -0.31]];
function standPray(tk, fold, ruku, tb) {
  let hf = mixP(REST[0], EARS[0], tk), hn = mixP(REST[1], EARS[1], tk);
  hf = mixP(hf, CHEST2[0], fold * (1 - tk)); hn = mixP(hn, CHEST2[1], fold * (1 - tk));
  hf = mixP(hf, KNEES[0], ruku); hn = mixP(hn, KNEES[1], ruku);
  return K.standPose({ lean: 1.2 * ruku, hands: [hf, hn], headTilt: -0.05 * tk + 0.12 * ruku + 0.05 * fold * (1 - ruku) + breathe(tb) });
}
function sujud(t, a, b) {
  if (t < a + 0.6) { const p = K.prostratePose(K.lerp(0.45, 1, io(t, a, a + 0.6))); p.neck = 0.25; return p; }
  if (t < b) { const p = K.prostratePose(1); p.neck = 0.25; return p; }
  const up = io(t, b, b + 0.5); const p = K.prostratePose(1 - up); p.neck = 0.25 * (1 - up); return p;
}
const sitP = (t) => K.kneelPose({ lean: 0.04, hands: [[0.11, -0.2], [0.13, -0.19]], headTilt: 0.1 + breathe(t) });
// side view (the rig)
function profPray(t) {
  if (t < TK) return K.standPose({ hands: REST, headTilt: 0.05 + breathe(t) });
  if (t < SJ1) {
    const tk = pulse(t, TK, TK + 0.3, TK + 0.5, TK + 0.85), fold = io(t, TK + 0.5, TK + 0.85) * (1 - io(t, RK, RK + 0.3));
    const ruku = io(t, RK, RK + 0.55) * (1 - io(t, RU, RU + 0.5));
    return standPray(tk, fold, ruku, t);
  }
  if (t < SU1 + 0.5) return sujud(t, SJ1, SU1);
  if (t < SJ2) return sitP(t);
  if (t < SU2 + 0.5) return sujud(t, SJ2, SU2);
  if (t < QM) return sitP(t);
  if (t < TS) { const up = io(t, QM, QM + 0.8); return up < 0.5 ? sitP(t) : standPray(0, io(t, QM + 0.8, QM + 1.2), 0, t); }
  return sitP(t);
}
// back view: a few numbers morphed between key postures (top of the back, head, hem, widths, arms, soles)
const BREST = { top: -0.8, head: 1, headY: -0.905, hem: -0.035, wB: 0.13, wS: 0.125, dome: 0, fold: 0, raise: 0, down: 1, sit: 0, soles: 0, peek: 0 };
const BQIY = { ...BREST, fold: 1, down: 0 };
const BTKB = { ...BREST, raise: 1, down: 0 };
const BRUK = { top: -0.6, head: 0, headY: -0.6, hem: -0.035, wB: 0.13, wS: 0.145, dome: 1, fold: 0, raise: 0, down: 0, sit: 0, soles: 0, peek: 1 };
const BSUJ = { top: -0.34, head: 0, headY: -0.36, hem: 0, wB: 0.19, wS: 0.13, dome: 1.6, fold: 0, raise: 0, down: 0, sit: 0, soles: 1, peek: 0 };
const BSIT = { top: -0.56, head: 1, headY: -0.645, hem: 0, wB: 0.175, wS: 0.125, dome: 0, fold: 0, raise: 0, down: 0, sit: 1, soles: 0.55, peek: 0 };
const BK = [[0, BREST], [TK, BREST], [TK + 0.3, BTKB], [TK + 0.5, BTKB], [TK + 0.85, BQIY], [RK, BQIY], [RK + 0.55, BRUK], [RU, BRUK],
  [RU + 0.5, BREST], [SJ1, BREST], [SJ1 + 0.8, BSUJ], [SU1, BSUJ], [SU1 + 0.5, BSIT], [SJ2, BSIT], [SJ2 + 0.5, BSUJ], [SU2, BSUJ],
  [SU2 + 0.5, BSIT], [QM, BSIT], [QM + 0.8, BREST], [QM + 1.2, BQIY], [TS - 0.02, BQIY], [TS, BSIT], [99, BSIT]];
function backPray(t) {
  let i = 0; while (i < BK.length - 2 && t >= BK[i + 1][0]) i++;
  const [ta, Sa] = BK[i], [tb, Sb] = BK[i + 1], u = K.ease.inOutSine(K.clamp((t - ta) / Math.max(1e-6, tb - ta))), s = {};
  for (const k in Sa) s[k] = K.lerp(Sa[k], Sb[k], u);
  s.turn = io(t, SR, SR + 0.35) * (1 - io(t, SR + 0.65, SR + 0.95)) - io(t, SL, SL + 0.35) * (1 - io(t, SL + 0.65, SL + 0.95))
    - 0.55 * pulse(t, 46.3, 46.7, 47.5, 47.9);
  s.breath = s.head > 0.5 ? breathe(t) : 0;
  return s;
}
// the back-view figure (local units: standing height = 1, origin on the ground between the feet)
function backMan(ctx, x, y, s, B, look, P, al = 1) {
  if (al <= 0.01) return;
  ctx.save(); ctx.globalAlpha = al;
  // contact shadow
  ctx.save(); ctx.globalAlpha = 0.4 * al; ctx.drawImage(K.glowSprite('#1a0e06'), x - s * (B.wB + 0.1), y - s * 0.04, s * (B.wB + 0.1) * 2, s * 0.08); ctx.restore();
  ctx.translate(x, y); ctx.scale(s, s);
  const robe = look.robe, robeD = K.shade(robe, -0.25), skin = look.skin, top = B.top + B.breath;
  // heels under the hem (standing)
  if (B.hem < -0.005) {
    ctx.fillStyle = K.shade(skin, -0.15);
    for (const sx of [-0.04, 0.04]) { ctx.beginPath(); ctx.ellipse(sx, -0.014, 0.024, 0.017, 0, 0, K.TAU); ctx.fill(); }
    ctx.fillStyle = '#2a1d16'; for (const sx of [-0.04, 0.04]) ctx.fillRect(sx - 0.026, -0.006, 0.052, 0.006);
  }
  // arms behind the body edge: hanging, folded (elbows out), raised (takbir), on the thighs (sitting)
  const sleeve = (pts, w, a) => { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha = al * a; ctx.strokeStyle = robeD; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.stroke(); ctx.restore(); };
  const hand = (p, a) => { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha = al * a; ctx.fillStyle = skin; ctx.beginPath(); ctx.ellipse(p[0], p[1], 0.024, 0.03, 0, 0, K.TAU); ctx.fill(); ctx.restore(); };
  for (const sg of [-1, 1]) {
    const sh = [sg * B.wS * 0.92, top + 0.04];
    sleeve([sh, [sg * (B.wS + 0.02), -0.62], [sg * (B.wS + 0.012), -0.47]], 0.07, B.down); hand([sg * (B.wS + 0.012), -0.45], B.down);
    sleeve([sh, [sg * (B.wS + 0.035), -0.6], [sg * (B.wS - 0.02), -0.58]], 0.075, B.fold);
    sleeve([sh, [sg * 0.2, -0.71], [sg * 0.13, -0.86]], 0.065, B.raise); hand([sg * 0.13, -0.9], B.raise);
    sleeve([sh, [sg * (B.wS + 0.03), -0.42], [sg * (B.wS + 0.02), -0.3]], 0.07, B.sit);
  }
  // bowing: the top of the head shows just beyond the back (the camera is a little higher than him)
  if (B.peek > 0.01) {
    ctx.save(); ctx.globalAlpha = al * B.peek;
    ctx.fillStyle = skin; ctx.beginPath(); ctx.ellipse(0, top - 0.005, 0.05, 0.034, 0, 0, K.TAU); ctx.fill();
    ctx.fillStyle = look.wrap; ctx.beginPath(); ctx.ellipse(0, top - 0.02, 0.05, 0.03, 0, 0, K.TAU); ctx.fill();
    ctx.restore();
  }
  // the robe (body seen from behind)
  const bodyPath = () => {
    ctx.beginPath();
    ctx.moveTo(-B.wS, top + 0.035);
    ctx.bezierCurveTo(-B.wS - 0.02, top + 0.25, -B.wB - 0.01, B.hem - 0.2, -B.wB, B.hem);
    ctx.lineTo(B.wB, B.hem);
    ctx.bezierCurveTo(B.wB + 0.01, B.hem - 0.2, B.wS + 0.02, top + 0.25, B.wS, top + 0.035);
    ctx.quadraticCurveTo(B.wS * 0.9, top - 0.02 - 0.05 * B.dome, 0, top - 0.025 - 0.06 * B.dome);
    ctx.quadraticCurveTo(-B.wS * 0.9, top - 0.02 - 0.05 * B.dome, -B.wS, top + 0.035);
    ctx.closePath();
  };
  ctx.fillStyle = robe; bodyPath(); ctx.fill();
  ctx.save(); bodyPath(); ctx.clip();
  const g = ctx.createLinearGradient(-0.2, 0, 0.2, 0);
  g.addColorStop(0, K.rgba('#120c1c', 0.32)); g.addColorStop(0.5, K.rgba('#120c1c', 0.06)); g.addColorStop(0.85, K.rgba(P.key, 0)); g.addColorStop(1, K.rgba(P.key, 0.24));
  ctx.fillStyle = g; ctx.fillRect(-0.4, -1, 0.8, 1.1);
  // folds and the seam of the back
  ctx.strokeStyle = K.rgba(robeD, 0.5); ctx.lineWidth = 0.007;
  ctx.beginPath(); ctx.moveTo(0.004, top + 0.05); ctx.quadraticCurveTo(0.012, (top + B.hem) / 2, 0.0, B.hem); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-B.wS * 0.6, top + 0.2); ctx.quadraticCurveTo(-B.wB * 0.7, (top + B.hem) * 0.4, -B.wB * 0.62, B.hem); ctx.stroke();
  if (B.dome > 0.3) { ctx.globalAlpha = B.dome * 0.5; ctx.strokeStyle = K.rgba('#000000', 0.25); ctx.lineWidth = 0.01; ctx.beginPath(); ctx.ellipse(0, top + 0.1, B.wS * 0.8, 0.05, 0, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); ctx.globalAlpha = 1; }
  const v = ctx.createLinearGradient(0, B.hem - 0.25, 0, B.hem); v.addColorStop(0, K.rgba('#120c1c', 0)); v.addColorStop(1, K.rgba('#120c1c', 0.22));
  ctx.fillStyle = v; ctx.fillRect(-0.4, -1, 0.8, 1.1);
  ctx.restore();
  // rim of light on the sunny side
  ctx.save(); ctx.strokeStyle = K.rgba(P.rim, 0.5 * P.rimA); ctx.lineWidth = 0.008; ctx.beginPath(); ctx.moveTo(B.wS, top + 0.05);
  ctx.bezierCurveTo(B.wS + 0.02, top + 0.25, B.wB + 0.01, B.hem - 0.2, B.wB, B.hem - 0.01); ctx.stroke(); ctx.restore();
  // prostration: the elbows out on the ground on either side
  if (B.soles > 0.75) {
    ctx.save(); ctx.globalAlpha = al * (B.soles - 0.75) * 4;
    for (const sg of [-1, 1]) { ctx.fillStyle = robeD; ctx.beginPath(); ctx.ellipse(sg * (B.wB + 0.035), -0.03, 0.05, 0.032, sg * 0.3, 0, K.TAU); ctx.fill(); }
    ctx.restore();
  }
  // soles (prostration: both feet upright on the toes; sitting: the right foot upright)
  if (B.soles > 0.01) {
    ctx.save(); ctx.globalAlpha = al * Math.min(1, B.soles * 1.6);
    const feet = B.soles > 0.75 ? [-0.045, 0.045] : [0.07];
    for (const fx of feet) { ctx.fillStyle = K.shade(skin, 0.12); ctx.beginPath(); ctx.ellipse(fx, -0.035, 0.022, 0.04, 0, 0, K.TAU); ctx.fill();
      ctx.fillStyle = K.rgba('#5a3a26', 0.35); ctx.beginPath(); ctx.ellipse(fx, -0.012, 0.016, 0.012, 0, 0, K.TAU); ctx.fill(); }
    ctx.restore();
  }
  // head from behind: the nape, the white cap; a sliver of the beard when he turns his head (the greeting of peace)
  if (B.head > 0.01) {
    ctx.save(); ctx.globalAlpha = al * B.head;
    const hx = 0.014 * B.turn, hy = B.headY + B.breath;
    ctx.fillStyle = K.shade(skin, -0.12); ctx.fillRect(-0.026, hy + 0.03, 0.052, top - hy);
    ctx.fillStyle = skin; ctx.beginPath(); ctx.ellipse(hx, hy, 0.05, 0.064, 0, 0, K.TAU); ctx.fill();
    if (Math.abs(B.turn) > 0.02) {
      const sg = Math.sign(B.turn), a = Math.abs(B.turn);
      ctx.fillStyle = look.beard; ctx.globalAlpha = al * B.head * a;
      ctx.beginPath(); ctx.ellipse(hx + sg * 0.036, hy + 0.03, 0.02, 0.04, sg * 0.3, 0, K.TAU); ctx.fill();
      ctx.globalAlpha = al * B.head;
    }
    ctx.fillStyle = look.wrap; ctx.beginPath(); ctx.ellipse(hx, hy - 0.012, 0.053, 0.05, 0, Math.PI * 0.98, Math.PI * 2.02); ctx.closePath(); ctx.fill();
    ctx.fillRect(hx - 0.053, hy - 0.016, 0.106, 0.012);
    ctx.restore();
  }
  ctx.restore();
}

// ------------------------------------------------------------------ the man who passes (world metres, back view B)
const MX = 0.8, MD = 4.0;                  // the man who prays (lateral X, depth D)
const SX = MX, SD = MD + 1.55;             // his staff (the sutra)
const PD = 5.0;                            // the line of the passer's walk (across the space before him)
const MAT0 = MD - 0.22, MAT1 = MD + 1.32, MATW = 0.36;
// the foot that was going on, caught in the air; leaning back; the head bowed towards the man who prays
const STOP = { mode: 'stand', hip: [-0.01, -0.5], lean: -0.06, feet: [[-0.05, 0, 0], [0.2, -0.12, 0.4]], hands: [[-0.08, -0.5], [0.1, -0.5]], headTilt: 0.1, sway: 0, bend: [1, 1] };
function passer(t) {
  const a = { X: -9, D: PD, facing: 1, jug: 'hand', look: LK.PA };
  const walkTo = (x0, dist, lean = 0.06) => { a.pose = K.walkPose(dist / 1.75, { lean, stride: 0.8 }); };
  if (t < 19.9) {
    a.X = kf(t, [[13.8, -7.6], [18.7, -1.15]], K.ease.linear);
    if (t > 18.7) a.X = K.lerp(-1.15, -0.25, Math.sin(Math.PI / 2 * K.prog(t, 18.7, 19.9)));
    walkTo(0, a.X + 9);
    if (t > 19.4) { // the foot that goes on is caught in the air
      const held = K.walkPose(8.75 / 1.75, { lean: 0.06, stride: 0.8 });
      a.pose = lerpPose(held, STOP, io(t, 19.4, 19.9));
    }
  } else if (t < 21.9) {
    a.X = -0.25;
    const down = K.standPose({ lean: -0.02, feet: [[-0.04, 0, 0], [0.06, 0, 0]], hands: [[-0.08, -0.5], CHEST], headTilt: 0.05 });
    a.pose = lerpPose(STOP, down, io(t, 20.9, 21.7));
  } else if (t < 25.6) {
    a.X = kf(t, [[21.9, -0.25], [24.3, -0.95]]);
    const back = K.walkPose((a.X + 0.25) / 1.75, { lean: -0.02, stride: 0.42 });
    back.hands = [[-0.03, -0.5], mixP(CHEST, [0.07, -0.47], io(t, 23.2, 24.0))];
    a.pose = lerpPose(back, K.standPose({ hands: [[-0.03, -0.5], [0.07, -0.47]], headTilt: 0.06 }), io(t, 24.1, 24.6));
  } else if (t < 45.8) {
    a.X = -0.95;
    const bend = pulse(t, 25.9, 26.5, 26.7, 27.3);
    const stand = K.standPose({ lean: 0.5 * bend, hands: [mixP([-0.03, -0.5], FOLDF[0], io(t, 27.1, 27.7)), mixP([0.07, -0.47], FOLDF[1], io(t, 27.1, 27.7))],
      headTilt: 0.08 + 0.05 * io(t, 28, 31) + breathe(t, 1) + 0.03 * Math.sin(t * 0.37) });
    if (bend > 0) stand.hands[0] = mixP([-0.03, -0.5], [0.16, -0.2], bend);
    a.pose = stand;
    if (t > 26.6) a.jug = 'ground';
  } else if (t < 47.6) {
    a.X = -0.95;
    const bend = pulse(t, 45.8, 46.3, 46.4, 46.9);
    const hp = io(t, 46.6, 47.0) * (1 - io(t, 47.4, 47.7));
    a.pose = K.standPose({ lean: 0.5 * bend, hands: [bend > 0 ? mixP([-0.03, -0.5], [0.16, -0.2], bend) : [-0.03, -0.5], mixP(mixP(FOLDF[1], [0.07, -0.47], io(t, 45.8, 46.2)), CHEST, hp)],
      headTilt: 0.06 + 0.06 * hp });
    a.jug = t < 46.35 ? 'ground' : 'hand';
  } else {
    a.X = -0.95 + (t - 47.6) * 1.3;
    walkTo(0, a.X + 9);
  }
  return a;
}

// ------------------------------------------------------------------ perspective view (B): the courtyard seen towards the prayer hall
const XW = 6.8, DFC = 13.0, BAY = 2.2;
const view = (o) => ({ F: 1000, hz: 900, hc: 2.3, cx: W / 2, camX: 0.3, camD: 0, ...o });
function P3(v, X, Dd, up = 0) { const d = Math.max(0.25, Dd - v.camD), k = v.F / d; return [v.cx + (X - v.camX) * k, v.hz + (v.hc - up) * k, k]; }
function poly(ctx, pts) { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); }
function skyB(ctx, v, t, P, yTop) {
  const g = ctx.createLinearGradient(0, v.hz - 1300, 0, v.hz + 40);
  g.addColorStop(0, P.top); g.addColorStop(0.5, P.mid); g.addColorStop(0.85, P.low); g.addColorStop(1, P.hor);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, Math.min(H, yTop + 4));
  const sx = P.sunX * W + (0 - v.camX) * 8, sy = v.hz - 520 + P.sunY * 900;
  K.glow(ctx, sx, sy, 560, P.glowC, 0.28 * P.sunA); K.sun(ctx, sx, sy, 32, P.sunA, { col: '#fff3d6', halo: P.glowC });
  const c = A.clouds, cw = c.width, y = v.hz - 1250, drift = -(t * 9 + v.camX * 30);
  ctx.save(); ctx.globalAlpha = P.cloudA;
  for (let x = ((drift % cw) + cw) % cw - cw; x < W; x += cw) ctx.drawImage(c, x, y, cw, c.height);
  ctx.restore();
}
function floorB(ctx, v, P) {
  const d0 = Math.max(0.9, v.camD + 0.45), yF = P3(v, 0, DFC)[1];
  const g = ctx.createLinearGradient(0, yF, 0, H); g.addColorStop(0, P.floorD); g.addColorStop(1, P.floor);
  ctx.fillStyle = g; ctx.fillRect(0, yF, W, H - yF);
  // flagstones, 1.1 m, with a little variety of tone, and their joints
  const st = 1.1;
  for (let r = Math.floor(d0 / st); r * st < DFC; r++) {
    const da = Math.max(d0, r * st), db = Math.min(DFC, (r + 1) * st);
    const off = (r % 2) * 0.55;
    for (let c = -7; c <= 7; c++) {
      const xa = Math.max(-XW, c * st + off - st / 2), xb = Math.min(XW, c * st + off + st / 2);
      if (xb <= xa) continue;
      const p = [P3(v, xa, da), P3(v, xb, da), P3(v, xb, db), P3(v, xa, db)];
      if (Math.max(p[0][0], p[1][0], p[2][0], p[3][0]) < 0 || Math.min(p[0][0], p[1][0], p[2][0], p[3][0]) > W) continue;
      const n = K.rnd(r * 31 + c, 7);
      ctx.fillStyle = K.shade(P.floor, (n - 0.5) * 0.12 - 0.08 * (1 - (da - d0) / (DFC - d0)));
      poly(ctx, p); ctx.fill();
      ctx.strokeStyle = K.rgba('#5a4026', 0.22); ctx.lineWidth = Math.max(0.6, 0.012 * p[0][2]); ctx.stroke();
      if (n > 0.82) { const q = P3(v, (xa + xb) / 2 + 0.2, (da + db) / 2); ctx.fillStyle = K.rgba('#5a4026', 0.12); ctx.beginPath(); ctx.ellipse(q[0], q[1], 0.12 * q[2], 0.03 * q[2], 0, 0, K.TAU); ctx.fill(); }
    }
  }
  // the shade of the right arcade on the floor (low sun on the right)
  ctx.save(); ctx.globalAlpha = P.shadeA;
  ctx.fillStyle = '#3a2a3a'; poly(ctx, [P3(v, XW, d0), P3(v, XW - 2.6, d0), P3(v, XW - 2.6, DFC), P3(v, XW, DFC)]); ctx.fill();
  ctx.restore();
}
// an arched opening in a side wall (plane X = xs) between depths da..db (pointed arch)
function archPts(v, xs, da, db, hs, ha, n = 14) {
  const pts = [P3(v, xs, da, 0), P3(v, xs, da, hs)];
  for (let i = 1; i < n; i++) { const u = i / n, x = Math.abs(2 * u - 1), h = hs + (ha - hs) * (0.7 * Math.sqrt(1 - x) + 0.3 * Math.sqrt(1 - x * x)); pts.push(P3(v, xs, K.lerp(da, db, u), h)); }
  pts.push(P3(v, xs, db, hs), P3(v, xs, db, 0));
  return pts;
}
function sideWall(ctx, v, P, xs) {
  const d0 = Math.max(1.0, v.camD + 0.5), top = 4.6;
  // wall face
  ctx.fillStyle = xs < 0 ? P.stone : K.shade(P.stone, -0.18);
  poly(ctx, [P3(v, xs, d0, 0), P3(v, xs, d0, top), P3(v, xs, DFC, top), P3(v, xs, DFC, 0)]); ctx.fill();
  // openings (one per bay), dark inside, a lit back wall
  for (let k = 0; k < 6; k++) {
    const db = DFC - 0.35 - k * BAY, da = db - BAY + 0.55;
    if (db < d0) break;
    const pts = archPts(v, xs, Math.max(d0, da), db, 2.5, 3.6);
    ctx.fillStyle = K.shade(P.stoneD, -0.55); poly(ctx, pts); ctx.fill();
    ctx.save(); poly(ctx, pts); ctx.clip();
    const q0 = P3(v, xs, (da + db) / 2, 0), q1 = P3(v, xs, (da + db) / 2, 3.6);
    const gg = ctx.createLinearGradient(0, q1[1], 0, q0[1]); gg.addColorStop(0, K.rgba('#1a1018', 0.6)); gg.addColorStop(1, K.rgba(P.stoneD, 0.35));
    ctx.fillStyle = gg; ctx.fillRect(0, q1[1], W, q0[1] - q1[1]);
    ctx.restore();
    // voussoir rim
    ctx.strokeStyle = K.rgba(P.stoneL, 0.6); ctx.lineWidth = Math.max(1, 0.05 * pts[1][2]); ctx.beginPath();
    pts.slice(1, -1).forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.stroke();
  }
  // cornice and parapet
  ctx.fillStyle = K.shade(P.stone, -0.25); poly(ctx, [P3(v, xs, d0, top), P3(v, xs, d0, top + 0.18), P3(v, xs, DFC, top + 0.18), P3(v, xs, DFC, top)]); ctx.fill();
  for (let dd = DFC; dd > d0; dd -= 0.6) { const a = P3(v, xs, dd, top + 0.18), b = P3(v, xs, Math.max(d0, dd - 0.35), top + 0.5), c = P3(v, xs, Math.max(d0, dd - 0.35), top + 0.18);
    ctx.fillStyle = P.stone; ctx.fillRect(Math.min(a[0], c[0]), b[1], Math.abs(c[0] - a[0]) + 0.5, a[1] - b[1]); }
}
function facadeB(ctx, v, P) {
  const [x0, y0, k] = P3(v, -XW, DFC, 0), s = k / 100, c = A.facade;
  ctx.drawImage(c, x0, y0 - c.height * s, c.width * s, c.height * s);
  if (P.gradeA > 0.18) { ctx.save(); ctx.globalAlpha = (P.gradeA - 0.12) * 0.6; ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = '#ffb880'; ctx.fillRect(x0, y0 - c.height * s, c.width * s, c.height * s); ctx.restore(); }
}
// the reed mat (on the floor), and the staff
function matB(ctx, v, P, u = 1) {
  if (u <= 0.01) return;
  const d1 = K.lerp(MAT0 + 0.05, MAT1, u);
  const p = [P3(v, MX - MATW, MAT0), P3(v, MX + MATW, MAT0), P3(v, MX + MATW, d1), P3(v, MX - MATW, d1)];
  ctx.fillStyle = MAT; poly(ctx, p); ctx.fill();
  ctx.save(); poly(ctx, p); ctx.clip();
  ctx.strokeStyle = K.rgba(MATD, 0.55);
  for (let i = 1; i < 12; i++) { const xx = MX - MATW + (2 * MATW * i) / 12, a = P3(v, xx, MAT0), b = P3(v, xx, d1); ctx.lineWidth = Math.max(0.6, 0.01 * a[2]); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
  ctx.restore();
  ctx.strokeStyle = '#7a3a2a'; ctx.lineWidth = Math.max(1, 0.035 * p[0][2]); poly(ctx, p); ctx.stroke();
}
function staffAt(ctx, base, top, k, P) {
  ctx.save(); ctx.globalAlpha = 0.3; ctx.drawImage(K.glowSprite('#1a0e06'), base[0] - 0.12 * k, base[1] - 0.02 * k, 0.24 * k, 0.04 * k); ctx.restore();
  ctx.save(); ctx.strokeStyle = STAFF; ctx.lineCap = 'round'; ctx.lineWidth = Math.max(2, 0.04 * k);
  ctx.beginPath(); ctx.moveTo(base[0], base[1]); ctx.lineTo(top[0], top[1]); ctx.stroke();
  ctx.strokeStyle = K.rgba(P.rim, 0.5); ctx.lineWidth = Math.max(1, 0.012 * k); ctx.beginPath(); ctx.moveTo(base[0] + 0.012 * k, base[1]); ctx.lineTo(top[0] + 0.012 * k, top[1]); ctx.stroke();
  ctx.restore();
}
// a clay water jug (base point x, y; height h px)
function jug(ctx, x, y, h, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.fillStyle = JUG; ctx.beginPath(); ctx.moveTo(-h * 0.14, 0); ctx.bezierCurveTo(-h * 0.42, -h * 0.2, -h * 0.36, -h * 0.66, -h * 0.12, -h * 0.78);
  ctx.lineTo(-h * 0.14, -h); ctx.lineTo(h * 0.14, -h); ctx.lineTo(h * 0.12, -h * 0.78); ctx.bezierCurveTo(h * 0.36, -h * 0.66, h * 0.42, -h * 0.2, h * 0.14, 0); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = K.shade(JUG, -0.3); ctx.lineWidth = h * 0.06; ctx.beginPath(); ctx.moveTo(h * 0.12, -h * 0.9); ctx.quadraticCurveTo(h * 0.42, -h * 0.85, h * 0.3, -h * 0.5); ctx.stroke();
  ctx.fillStyle = K.rgba('#ffffff', 0.16); ctx.beginPath(); ctx.ellipse(h * 0.12, -h * 0.45, h * 0.06, h * 0.2, 0.2, 0, K.TAU); ctx.fill();
  ctx.fillStyle = K.rgba('#000000', 0.18); ctx.beginPath(); ctx.ellipse(-h * 0.12, -h * 0.42, h * 0.12, h * 0.3, 0, 0, K.TAU); ctx.fill();
  ctx.restore();
}
// the ablution fountain (world X, D; radius r m)
const FOUNT = { X: -3.4, D: 8.6, r: 0.95 };
function fountain(ctx, v, t, P) {
  const { X, D: Dd, r } = FOUNT, c = P3(v, X, Dd), k = c[2];
  if (c[0] < -r * k * 2 || c[0] > W + r * k * 2) return;
  const ring = (h, rr) => { const pts = []; for (let i = 0; i < 8; i++) { const a = (i / 8) * K.TAU + Math.PI / 8; pts.push(P3(v, X + Math.cos(a) * rr, Dd + Math.sin(a) * rr, h)); } return pts; };
  const lo = ring(0, r), hi = ring(0.42, r), wt = ring(0.36, r * 0.86);
  ctx.save(); ctx.globalAlpha = 0.3; ctx.drawImage(K.glowSprite('#1a0e06'), c[0] - r * k * 1.3, c[1] - r * k * 0.25, r * k * 2.6, r * k * 0.5); ctx.restore();
  // the basin's side: the faces toward the camera
  for (let i = 0; i < 8; i++) { const j = (i + 1) % 8; if (lo[i][1] + lo[j][1] < 2 * c[1] - 2) continue;
    ctx.fillStyle = K.shade(P.stone, -0.05 - 0.12 * Math.abs(Math.cos((i / 8) * K.TAU))); poly(ctx, [lo[i], lo[j], hi[j], hi[i]]); ctx.fill(); }
  ctx.fillStyle = K.shade(P.stone, 0.1); poly(ctx, hi); ctx.fill();
  ctx.fillStyle = '#6f9fb0'; poly(ctx, wt); ctx.fill();
  ctx.save(); poly(ctx, wt); ctx.clip();
  for (let i = 0; i < 3; i++) { const u = ((t * 0.5 + i / 3) % 1), rr = r * 0.8 * u, q = P3(v, X, Dd, 0.36); ctx.strokeStyle = K.rgba('#e8f4f6', 0.5 * (1 - u)); ctx.lineWidth = Math.max(1, 0.02 * k);
    ctx.beginPath(); ctx.ellipse(q[0], q[1], rr * k, rr * k * 0.22, 0, 0, K.TAU); ctx.stroke(); }
  ctx.restore();
  // the spout and its jet
  const s0 = P3(v, X, Dd, 0.36), s1 = P3(v, X, Dd, 0.75);
  ctx.fillStyle = K.shade(P.stone, -0.15); ctx.fillRect(s0[0] - 0.05 * k, s1[1], 0.1 * k, s0[1] - s1[1]);
  K.emit(t, { rate: 26, life: 0.7, seed: 61 }, (i, age, u, rr) => {
    const ang = rr(0) * K.TAU, sp = 0.18 + 0.1 * rr(1), h = 0.75 + 1.9 * age - 4.9 * age * age;
    const q = P3(v, X + Math.cos(ang) * sp * age * 2, Dd + Math.sin(ang) * sp * age * 2, Math.max(0.36, h));
    ctx.fillStyle = K.rgba('#eaf6fa', 0.75 * (1 - u)); ctx.beginPath(); ctx.arc(q[0], q[1], Math.max(1, 0.018 * k), 0, K.TAU); ctx.fill();
  });
}
// doves on the paving (pecking) and doves in flight
function dove(ctx, x, y, s, f, peck, col = '#8c8fa0') {
  ctx.save(); ctx.translate(x, y); ctx.scale(f * s, s);
  ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(0, -0.5, 0.62, 0.34, -0.15, 0, K.TAU); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-0.5, -0.55); ctx.lineTo(-1.05, -0.62); ctx.lineTo(-0.95, -0.38); ctx.closePath(); ctx.fill();
  const hy = -0.78 + 0.45 * peck, hx = 0.55 + 0.12 * peck;
  ctx.beginPath(); ctx.ellipse(hx, hy, 0.22, 0.2, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = '#d89a70'; ctx.beginPath(); ctx.moveTo(hx + 0.18, hy - 0.02); ctx.lineTo(hx + 0.36, hy + 0.04); ctx.lineTo(hx + 0.18, hy + 0.07); ctx.closePath(); ctx.fill();
  ctx.fillStyle = K.shade(col, -0.25); ctx.beginPath(); ctx.ellipse(-0.08, -0.52, 0.36, 0.17, -0.2, 0, K.TAU); ctx.fill();
  ctx.strokeStyle = '#c07a5a'; ctx.lineWidth = 0.07; ctx.beginPath(); ctx.moveTo(0.05, -0.2); ctx.lineTo(0.02, 0); ctx.moveTo(0.18, -0.2); ctx.lineTo(0.2, 0); ctx.stroke();
  ctx.restore();
}
const DOVES = [[-2.6, 7.2, 0.3], [-2.1, 7.8, 1.7], [-3.2, 8.4, 3.1], [2.4, 8.9, 0.9], [3.0, 9.6, 2.2]];
function flock(ctx, t, t0, y0, dir = 1, n = 7) {
  if (t < t0 || t > t0 + 8) return;
  for (let i = 0; i < n; i++) {
    const u = (t - t0 - i * 0.1) / 8; if (u < 0) continue;
    const x = dir > 0 ? -80 + u * (W + 200) + K.rnd(i, 3) * 140 : W + 80 - u * (W + 200) - K.rnd(i, 3) * 140, y = y0 + K.rnd(i, 4) * 160 - u * 160;
    const fl = Math.sin(t * 13 + i * 1.7), s = 12 + K.rnd(i, 5) * 6;
    ctx.save(); ctx.strokeStyle = 'rgba(70,60,70,0.7)'; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x - s, y - fl * s * 0.6); ctx.quadraticCurveTo(x - s * 0.4, y - s * 0.3, x, y); ctx.quadraticCurveTo(x + s * 0.4, y - s * 0.3, x + s, y - fl * s * 0.6); ctx.stroke(); ctx.restore();
  }
}

// the whole courtyard, from view v at time t (o: {walkIn, hideMan, hidePasser, tight})
function sceneB(ctx, v, t, o = {}) {
  const P = palAt(t);
  const yTop = P3(v, 0, DFC, 0)[1];
  skyB(ctx, v, t, P, yTop);
  floorB(ctx, v, P);
  facadeB(ctx, v, P);
  sideWall(ctx, v, P, -XW); sideWall(ctx, v, P, XW);
  const list = [];
  // doves pecking on the paving
  DOVES.forEach(([X, Dd, ph], i) => list.push({ D: Dd, f: () => {
    const wx = X + 0.15 * Math.sin(t * 0.3 + ph), q = P3(v, wx, Dd); if (q[0] < -50 || q[0] > W + 50) return;
    const peck = Math.max(0, Math.sin(t * 2.3 + ph * 2)) ** 3;
    dove(ctx, q[0], q[1], 0.16 * q[2], Math.sin(t * 0.3 + ph + 1) > 0 ? 1 : -1, peck);
  } }));
  // the ablution fountain: an octagonal basin, a small jet falling back (alive)
  list.push({ D: FOUNT.D, f: () => fountain(ctx, v, t, P) });
  // two men sitting in the shade of the left arcade (far)
  for (const [X, Dd, look, ph] of [[-6.1, 9.4, LK.S1, 0], [-5.8, 10.6, LK.S2, 2]]) list.push({ D: Dd, f: () => {
    const q = P3(v, X, Dd); if (q[0] < -200 || q[0] > W + 200) return;
    K.figure(ctx, q[0], q[1], 1.75 * q[2], 1, K.sitPose({ headTilt: 0.12 + 0.04 * Math.sin(t * 0.5 + ph), hands: [[0.17, -0.3], [0.19, -0.29]] }), look, lightOf(P, { shade: 1 }), { shadowA: 0.25 });
  } });
  // mat and staff
  list.push({ D: MAT1 + 0.01, f: () => matB(ctx, v, P, o.matU ?? 1) });
  if (o.staff !== false) list.push({ D: SD, f: () => { const b = P3(v, SX, SD), tp = P3(v, SX, SD, 1.42); staffAt(ctx, b, tp, b[2], P); } });
  // the man who prays (back view) and the man who passes
  if (!o.hideMan) list.push({ D: MD, f: () => { const q = P3(v, MX, MD); backMan(ctx, q[0], q[1], 1.75 * q[2], backPray(t), LK.PR, P); } });
  if (!o.hidePasser) {
    const a = passer(t);
    list.push({ D: a.D, f: () => {
      const q = P3(v, a.X, a.D), s = 1.75 * q[2];
      if (q[0] < -s || q[0] > W + s) return;
      if (!a.pose._hands) K.figure(ctx, q[0], q[1], s, a.facing, a.pose, a.look, lightOf(P), { shadow: false, alpha: 0 });
      const hs = a.pose._hands;
      if (a.jug === 'hand' && hs) jug(ctx, q[0] + a.facing * (hs[0][0] - 0.07) * s, q[1] + hs[0][1] * s + s * 0.15, s * 0.16, 0.08 * Math.sin((a.pose.ph || 0) * K.TAU));
      K.figure(ctx, q[0], q[1], s, a.facing, a.pose, a.look, lightOf(P), { shadowA: 0.4 });
      if (a.jug === 'ground') { const g = P3(v, -1.42, PD - 0.05); jug(ctx, g[0], g[1], s * 0.16); }
    } });
  }
  if (o.extra) list.push(...o.extra);
  list.sort((p, q) => q.D - p.D);
  for (const it of list) it.f();
  // grade, light
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = P.gradeA; ctx.fillStyle = P.grade; ctx.fillRect(0, 0, W, H); ctx.restore();
  K.glow(ctx, W * 0.95, v.hz - 200, 1300, P.glowC, P.glowA, 'lighter', 0.6);
  K.motes(ctx, t, { n: 22, y0: 400, y1: 1600, col: '#ffe8bf', a: P.dust, r: [1.2, 3], rise: 7, seed: 31 });
}

// ------------------------------------------------------------------ side view (A): seen from his left side (the side the
// man with the jug stands on): he faces right, his staff to the right
const MHA = 360, GY = 300, FBA = 150, PXM = 205.7;          // px per metre in the side view
const cm = (X, z, sy, Y = GY) => ({ x: X, y: 0, z, hy: sy - Y * z, cx: W / 2 });
const STAFF_A = (SD - MD) * PXM, MATA0 = -(MD - MAT0) * PXM - 20, MATA1 = (MAT1 - MD) * PXM;
function sceneA(ctx, cam, t, o = {}) {
  const P = palAt(t);
  // sky above the arcade
  const yb = K.proj(cam, 0, FBA, 0.75)[1];
  const g = ctx.createLinearGradient(0, yb - 1400, 0, yb); g.addColorStop(0, P.top); g.addColorStop(0.55, P.mid); g.addColorStop(1, P.low);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, Math.max(0, yb));
  const c = A.clouds, cw = c.width, drift = -(t * 9 + cam.x * 0.05);
  ctx.save(); ctx.globalAlpha = P.cloudA; for (let x = ((drift % cw) + cw) % cw - cw; x < W; x += cw) ctx.drawImage(c, x, yb - 1500, cw, c.height); ctx.restore();
  // the arcade across the courtyard (a little parallax), then the paving
  K.drawLayer(ctx, cam, { variants: [A.arcade], p: 0.75, x0: -A.arcade.width / 2, y0: FBA - A.arcade.height, tile: true }, 0);
  if (P.gradeA > 0.18) { ctx.save(); ctx.globalAlpha = (P.gradeA - 0.12) * 0.6; ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = '#ffb880'; ctx.fillRect(0, 0, W, yb); ctx.restore(); }
  K.drawLayer(ctx, cam, { variants: [A.floor], p: 1, x0: -1200, y0: FBA - 2, tile: true }, 0);
  const yf = K.proj(cam, 0, FBA, 1)[1], ao = ctx.createLinearGradient(0, yf - 4, 0, yf + 60 * cam.z);
  ao.addColorStop(0, K.rgba('#2a1608', 0.4)); ao.addColorStop(1, K.rgba('#2a1608', 0)); ctx.fillStyle = ao; ctx.fillRect(0, yf - 4, W, 64 * cam.z);
  const L = lightOf(P, { dir: 1 });
  // the reed mat (unrolling to the right), the roll
  const u = o.matU ?? 1, xa = MATA0, xb = K.lerp(MATA0 + 30, MATA1, u);
  if (u > 0.02) {
    const p = [K.proj(cam, xa, GY - 12, 1), K.proj(cam, xb, GY - 12, 1), K.proj(cam, xb + 10, GY + 12, 1), K.proj(cam, xa - 10, GY + 12, 1)];
    ctx.fillStyle = MAT; poly(ctx, p); ctx.fill();
    ctx.save(); poly(ctx, p); ctx.clip(); ctx.strokeStyle = K.rgba(MATD, 0.5); ctx.lineWidth = 2 * cam.z;
    for (let k = 1; k < 4; k++) { const y = K.lerp(p[0][1], p[3][1], k / 4); ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); } ctx.restore();
    ctx.strokeStyle = '#7a3a2a'; ctx.lineWidth = 3 * cam.z; poly(ctx, p); ctx.stroke();
  }
  if (u < 0.999 && o.rollAt && t > 8.0) { const r = K.proj(cam, xb, GY - 8, 1), rr = 15 * cam.z * (1 - 0.6 * u); ctx.fillStyle = MATD; ctx.beginPath(); ctx.ellipse(r[0], r[1] - rr * 0.7, rr, rr, 0, 0, K.TAU); ctx.fill(); }
  if (o.staff) o.staff(ctx, cam, P);
  if (o.man) o.man(ctx, cam, P, L);
  // over the shoulder of the man with the jug (dark, large, at the left edge): what he sees
  if (o.pov) {
    const s = MHA * cam.z * 1.45, x = 70, y = H + s * 0.18;
    const hp = io(t, 22.9, 23.5);
    const pose = K.standPose({ lean: -0.02 * hp, hands: [[-0.03, -0.5], mixP([0.07, -0.47], CHEST, hp)], headTilt: 0.04 + 0.04 * hp });
    K.figure(ctx, x, y, s, 1, pose, LK.PA, lightOf(P, { shade: 1 }), { shadow: false, alpha: 0 });
    const h0 = pose._hands[0]; jug(ctx, x + (h0[0] - 0.07) * s, y + h0[1] * s + s * 0.15, s * 0.16);
    K.figure(ctx, x, y, s, 1, pose, LK.PA, lightOf(P, { shade: 1 }), { shadow: false });
  }
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = P.gradeA; ctx.fillStyle = P.grade; ctx.fillRect(0, 0, W, H); ctx.restore();
  K.glow(ctx, W * 0.95, yb - 300, 1200, P.glowC, P.glowA, 'lighter', 0.6);
  K.motes(ctx, t, { n: 20, y0: 400, y1: 1600, col: '#ffe8bf', a: P.dust, r: [1.2, 3], rise: 7, seed: 33 });
}
const staffFixed = (ctx, cam, P) => { const b = K.proj(cam, STAFF_A, GY - 4, 1), tp = K.proj(cam, STAFF_A + 3, GY - 4 - 1.42 * PXM, 1); staffAt(ctx, b, tp, PXM * cam.z, P); };
const prayerA = (t) => (ctx, cam, P, L) => { const [x, y, z] = K.proj(cam, 0, GY, 1); K.figure(ctx, x, y, MHA * z, 1, profPray(t), LK.PR, L, { shadowA: 0.42 }); };

// ------------------------------------------------------------------ painting (setup)
function wallDabs(x, x0, y0, w, h, col, seed, dens = 260) {
  for (let i = 0; i < (w * h) / dens; i++) K.dab(x, x0 + K.rnd(i, seed) * w, y0 + K.rnd(i, seed + 1) * h, 16 + K.rnd(i, seed + 2) * 54, 3 + K.rnd(i, seed + 3) * 6, (K.rnd(i, seed + 4) - 0.5) * 0.2, K.shade(col, (K.rnd(i, seed + 5) - 0.5) * 0.14), 0.26, i + seed * 1000, 3);
}
function pointedArch(x, xm, yb, w, ys, ya) {
  x.beginPath(); x.moveTo(xm - w / 2, yb); x.lineTo(xm - w / 2, yb - ys);
  for (let i = 1; i <= 16; i++) { const u = i / 16, q = Math.abs(2 * u - 1); x.lineTo(xm - w / 2 + w * u, yb - ys - (ya - ys) * (0.7 * Math.sqrt(1 - q) + 0.3 * Math.sqrt(1 - q * q))); }
  x.lineTo(xm + w / 2, yb); x.closePath();
}
// the prayer hall seen across the courtyard (100 px per metre): five arches, a parapet, an ochre dome, a minaret
function paintFacade() {
  const w = 1360, h = 1400, base = h, P = PB;
  const [c, x] = K.mk(w, h);
  // minaret on the left corner
  const mx = 70;
  x.fillStyle = K.shade(P.stone, -0.06); x.fillRect(mx - 46, base - 1080, 92, 1080);
  x.fillStyle = K.shade(P.stone, -0.16); x.fillRect(mx - 58, base - 1100, 116, 26); x.fillRect(mx - 36, base - 1270, 72, 170);
  x.fillStyle = K.shade(P.stone, -0.3); x.beginPath(); x.moveTo(mx - 40, base - 1270); x.quadraticCurveTo(mx, base - 1400, mx + 40, base - 1270); x.closePath(); x.fill();
  for (let i = 0; i < 4; i++) { x.fillStyle = '#3a2a28'; x.beginPath(); x.roundRect(mx - 10, base - 1240 + i * 0, 20, 46, 10); x.fill(); }
  for (const yy of [base - 820, base - 640]) { x.fillStyle = '#3a2a28'; x.beginPath(); x.roundRect(mx - 9, yy, 18, 44, 9); x.fill(); }
  // dome behind the hall (ochre plaster, ribs) on a drum
  const dx = 760, dR = 230, dy = base - 640;
  x.fillStyle = K.shade(P.stone, -0.1); x.fillRect(dx - dR * 0.92, dy - 120, dR * 1.84, 130);
  for (let i = -3; i <= 3; i++) { x.fillStyle = '#4a3430'; x.beginPath(); x.roundRect(dx + i * 54 - 9, dy - 100, 18, 56, 9); x.fill(); }
  const gd = x.createLinearGradient(dx - dR, 0, dx + dR, 0); gd.addColorStop(0, '#c9a06a'); gd.addColorStop(0.6, '#e2bf88'); gd.addColorStop(1, '#f2d6a2');
  x.fillStyle = gd; x.beginPath(); x.moveTo(dx - dR * 0.92, dy - 118); x.bezierCurveTo(dx - dR, dy - 380, dx - 40, dy - 470, dx, dy - 500); x.bezierCurveTo(dx + 40, dy - 470, dx + dR, dy - 380, dx + dR * 0.92, dy - 118); x.closePath(); x.fill();
  x.save(); x.clip(); x.strokeStyle = K.rgba('#8a6a40', 0.35); x.lineWidth = 3;
  for (let i = -4; i <= 4; i++) { x.beginPath(); x.moveTo(dx + i * dR * 0.22, dy - 118); x.quadraticCurveTo(dx + i * dR * 0.14, dy - 380, dx, dy - 500); x.stroke(); } x.restore();
  x.fillStyle = '#8a6a40'; x.fillRect(dx - 3, dy - 560, 6, 62); x.beginPath(); x.arc(dx, dy - 566, 9, 0, K.TAU); x.fill();
  // the hall's front wall
  const wallTop = base - 540;
  x.fillStyle = P.stone; x.fillRect(0, wallTop, w, 540);
  wallDabs(x, 0, wallTop, w, 540, P.stone, 51);
  // frieze + parapet with merlons
  x.fillStyle = K.shade(P.stone, -0.22); x.fillRect(0, wallTop, w, 18); x.fillStyle = K.shade(P.stone, 0.12); x.fillRect(0, wallTop + 18, w, 8);
  for (let mxx = 10; mxx < w; mxx += 56) { x.fillStyle = P.stone; x.beginPath(); x.moveTo(mxx, wallTop); x.lineTo(mxx, wallTop - 26); x.lineTo(mxx + 18, wallTop - 40); x.lineTo(mxx + 36, wallTop - 26); x.lineTo(mxx + 36, wallTop); x.closePath(); x.fill(); }
  // five arches (dark hall inside, a far lamp, the rugs' edge)
  for (let i = 0; i < 5; i++) {
    const xm = (i + 0.5) * (w / 5), aw = 190;
    x.fillStyle = K.shade(P.stoneD, -0.2); pointedArch(x, xm, base, aw + 26, 286, 432); x.fill();
    const gi = x.createLinearGradient(0, base - 420, 0, base); gi.addColorStop(0, '#22161a'); gi.addColorStop(0.7, '#3a2a2a'); gi.addColorStop(1, '#5a3e30');
    x.fillStyle = gi; pointedArch(x, xm, base, aw, 280, 420); x.fill();
    x.save(); pointedArch(x, xm, base, aw, 280, 420); x.clip();
    x.fillStyle = K.rgba('#ffcf8a', 0.12); x.beginPath(); x.ellipse(xm, base - 220, 60, 120, 0, 0, K.TAU); x.fill();
    x.strokeStyle = '#2a1c18'; x.lineWidth = 2; x.beginPath(); x.moveTo(xm, base - 420); x.lineTo(xm, base - 260); x.stroke();
    x.fillStyle = '#7a5a34'; x.beginPath(); x.roundRect(xm - 9, base - 262, 18, 24, 5); x.fill();
    x.fillStyle = '#7a2e28'; x.fillRect(xm - aw / 2, base - 26, aw, 26); x.fillStyle = K.rgba('#e8c886', 0.35); x.fillRect(xm - aw / 2, base - 26, aw, 4);
    x.restore();
    // ablaq voussoirs
    for (let k = 0; k < 9; k++) {
      const u0 = k / 9, u1 = (k + 1) / 9;
      x.strokeStyle = k % 2 ? '#b97e52' : '#f2e2c4'; x.lineWidth = 14; x.beginPath();
      for (let j = 0; j <= 6; j++) { const u = K.lerp(u0, u1, j / 6), q = Math.abs(2 * u - 1), px = xm - (aw + 14) / 2 + (aw + 14) * u, py = base - 283 - (427 - 283) * (0.7 * Math.sqrt(1 - q) + 0.3 * Math.sqrt(1 - q * q)); j ? x.lineTo(px, py) : x.moveTo(px, py); }
      x.stroke();
    }
  }
  // a band of light along the base and the roof edge
  x.fillStyle = K.rgba('#ffffff', 0.1); x.fillRect(0, wallTop + 26, w, 6);
  return c;
}
// the side arcade (side view): pointed arches, piers, parapet (bays 330 px)
function paintArcade() {
  const w = 1980, h = 720, base = h, P = PB, [c, x] = K.mk(w, h);
  const top = base - 560;
  x.fillStyle = P.stone; x.fillRect(0, top, w, 560); wallDabs(x, 0, top, w, 560, P.stone, 61);
  x.fillStyle = K.shade(P.stone, -0.22); x.fillRect(0, top, w, 18);
  for (let mxx = 0; mxx < w; mxx += 55) { x.fillStyle = P.stone; x.beginPath(); x.moveTo(mxx + 6, top); x.lineTo(mxx + 6, top - 26); x.lineTo(mxx + 24, top - 40); x.lineTo(mxx + 42, top - 26); x.lineTo(mxx + 42, top); x.closePath(); x.fill(); }
  for (let i = 0; i < 6; i++) {
    const xm = (i + 0.5) * 330, aw = 232;
    const gi = x.createLinearGradient(0, base - 400, 0, base); gi.addColorStop(0, '#2a1c1e'); gi.addColorStop(1, '#6a4c38');
    x.fillStyle = gi; pointedArch(x, xm, base, aw, 250, 390); x.fill();
    x.save(); pointedArch(x, xm, base, aw, 250, 390); x.clip();
    x.fillStyle = K.rgba(P.stoneD, 0.5); x.fillRect(xm - aw / 2, base - 210, aw, 210);
    x.fillStyle = '#3a2a24'; x.beginPath(); x.roundRect(xm - 26, base - 190, 52, 80, 26); x.fill();
    x.strokeStyle = K.rgba('#c9a46a', 0.5); x.lineWidth = 2; for (let k = -2; k <= 2; k++) { x.beginPath(); x.moveTo(xm + k * 9, base - 186); x.lineTo(xm + k * 9, base - 112); x.stroke(); }
    x.restore();
    x.strokeStyle = K.rgba('#f6e8cc', 0.7); x.lineWidth = 10; pointedArch(x, xm, base, aw + 10, 252, 395); x.stroke();
  }
  return c;
}
function paintFloorA() {
  const [c, x] = K.mk(2400, 1500), seed = 77;
  const g = x.createLinearGradient(0, 0, 0, 1500); g.addColorStop(0, '#c9ae86'); g.addColorStop(0.4, '#d6bc94'); g.addColorStop(1, '#c4a77e');
  x.fillStyle = g; x.fillRect(0, 0, 2400, 1500);
  for (let i = 0; i < 600; i++) { const cx = K.rnd(i, seed) * 2400, cy = Math.pow(K.rnd(i, seed + 1), 0.9) * 1500, L = (20 + K.rnd(i, seed + 2) * 70) * (0.6 + cy / 900);
    for (const ox of [-2400, 0, 2400]) K.dab(x, cx + ox, cy, L, 3 + cy / 300, 0, K.shade('#d2b890', (K.rnd(i, seed + 3) - 0.5) * 0.18), 0.2, i + seed * 99, 3); }
  x.strokeStyle = K.rgba('#5a4026', 0.22);
  for (let r = 0, y = 14; y < 1500; r++) {
    const hgt = 22 + r * 10; x.lineWidth = 1.1 + r * 0.25; x.beginPath(); x.moveTo(0, y); x.lineTo(2400, y); x.stroke();
    const step = 150 + r * 34;
    for (let u = (r % 2) * step * 0.5; u < 2400; u += step) { x.beginPath(); x.moveTo(u, y); x.lineTo(u + (u - 1200) * 0.05, y + hgt); x.stroke(); }
    y += hgt;
  }
  return c;
}
function paintClouds() {
  return K.paintSky({ w: 2160, h: 900, seed: 43, paint: 0, stops: [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0)']],
    clouds: { y0: 0.25, y1: 0.8, cover: 0.3, col: '#cdd3e0', lit: '#ffffff', litBottom: 0.75, sx: 700, sy: 70, flat: false } });
}
function setup(k, d) {
  K = k; D = d;
  [BUF, BUFX] = K.mk(W, H);
  A.clouds = paintClouds();
  A.facade = paintFacade();
  A.arcade = paintArcade();
  A.floor = paintFloorA();
}

// ------------------------------------------------------------------ shots
// captions: the narrator line alone, then the four parts of the saying building up, then Abu an-Nadr's words alone
const STACK = { nar: [W / 2, 560], c1: [W / 2, 400], c2: [W / 2, 522], c3: [W / 2, 644], c4: [W / 2, 766], nadr: [W / 2, 520] };
const CLOSE = { F: 1000, hz: 1000, hc: 1.75 };               // eye level: heads near the horizon, the feet low in the frame
// cover: from behind, the man standing in prayer, his staff before him; the man with the jug stopped short, one foot raised
function S0(ctx, t) {
  sceneB(ctx, view({ F: 1000, hz: 1010, hc: 1.6, camD: 0.9 + 0.05 * t, camX: -0.32 }), 19.95 + 0.1 * t);
}
// the courtyard from above; the camera comes down; the man in green walks in with his rolled mat and his staff
function S1(ctx, t) {
  const u = K.ease.inOutSine(K.prog(t, 1.0, 6.0));
  const v = view({ camD: K.lerp(-8.5, -1.4, u), camX: K.lerp(-0.6, -0.2, u), hc: K.lerp(8.5, 2.2, u), hz: K.lerp(330, 930, u), F: 1000 });
  const X = kf(t, [[1.0, -4.8], [6.0, 0.6]], K.ease.linear);
  const walker = { D: MD, f: () => {
    const q = P3(v, X, MD), s = 1.75 * q[2];
    const pose = K.walkPose((X + 4.8) / 1.75, { lean: 0.05, stride: 0.75 });
    pose.hands[0] = [0.02, -0.5];
    K.figure(ctx, q[0], q[1], s, 1, pose, { ...LK.PR, staff: STAFF }, lightOf(palAt(t)), { shadowA: 0.4 });
    const h = pose._hands[0]; ctx.save(); ctx.translate(q[0] + h[0] * s, q[1] + h[1] * s); ctx.rotate(-0.2);
    ctx.fillStyle = MAT; ctx.beginPath(); ctx.roundRect(-0.05 * s, -0.12 * s, 0.1 * s, 0.26 * s, 0.05 * s); ctx.fill();
    ctx.strokeStyle = MATD; ctx.lineWidth = 0.01 * s; for (const yy of [-0.06, 0.04]) { ctx.beginPath(); ctx.moveTo(-0.05 * s, yy * s); ctx.lineTo(0.05 * s, yy * s); ctx.stroke(); } ctx.restore();
  } };
  sceneB(ctx, v, t, { hideMan: true, hidePasser: true, staff: false, matU: 0, extra: [walker] });
  flock(ctx, t, 1.2, 380, 1);
}
// side view: he plants his staff before him, unrolls the mat, the takbir, standing in prayer
function manA(t) {
  return (ctx, cam, P, L) => {
    let X = 0, pose;
    if (t < 8.2) {
      X = kf(t, [[6.0, -100], [7.0, 190], [7.3, 190], [8.2, 0]], K.ease.linear);
      pose = t < 7.0 ? K.walkPose((X + 100) / MHA, { lean: 0.05, stride: 0.5 })
        : t < 7.3 ? K.standPose({ lean: 0.2, hands: [[-0.02, -0.5], [0.27, -0.58]], headTilt: 0.1 })
          : K.walkPose((X - 190) / MHA, { lean: -0.02, stride: 0.42 });
    } else if (t < 9.8) {
      const bend = pulse(t, 8.2, 8.55, 9.2, 9.7);
      pose = K.standPose({ lean: 0.55 * bend, hands: [mixP(REST[0], [0.22, -0.3], bend), mixP(REST[1], [0.24, -0.3], bend)], headTilt: 0.1 * bend + breathe(t) });
    } else pose = profPray(t);
    const [x, y, z] = K.proj(cam, X, GY, 1), s = MHA * z;
    K.figure(ctx, x, y, s, 1, pose, LK.PR, L, { shadowA: 0.42 });
    // the staff in his hand until it is planted; the rolled mat under his arm until he unrolls it
    if (t < 7.2) {
      const h = pose._hands ? pose._hands[1] : [0.05, -0.5], hx = x + h[0] * s, hy = y + h[1] * s;
      const plant = io(t, 6.8, 7.15), bx = K.lerp(hx + 0.1 * s, K.proj(cam, STAFF_A, GY, 1)[0], plant);
      staffAt(ctx, [bx, y - 2], [K.lerp(hx - 0.02 * s, bx + 3 * z, plant), K.lerp(hy - 0.45 * s, y - 2 - 1.42 * PXM * z, plant)], PXM * z, P);
    }
    if (t < 8.3) {
      const h = pose._hands ? pose._hands[0] : [-0.02, -0.5];
      ctx.save(); ctx.translate(x + h[0] * s, y + h[1] * s); ctx.rotate(-0.25);
      ctx.fillStyle = MAT; ctx.beginPath(); ctx.roundRect(-0.045 * s, -0.12 * s, 0.09 * s, 0.25 * s, 0.045 * s); ctx.fill(); ctx.restore();
    }
  };
}
const staffPlant = (t) => (ctx, cam, P) => { if (t >= 7.2) staffFixed(ctx, cam, P); };
function S2(ctx, t) {
  const cam = cm(kf(t, [[6.0, 20], [9.6, 90]]), kf(t, [[6.0, 1.55], [9.6, 1.68]]), 1490);
  sceneA(ctx, cam, t, { man: manA(t), staff: staffPlant(t), matU: io(t, 8.35, 9.3), rollAt: true });
}
function S2b(ctx, t) {
  const cam = cm(kf(t, [[9.6, 150], [14.0, 140]]), kf(t, [[9.6, 2.0], [14.0, 2.16]]), 1520);
  sceneA(ctx, cam, t, { man: manA(t), staff: staffPlant(t) });
}
// the man with the jug crosses the courtyard in a hurry (the camera travels with him)
function S3(ctx, t) {
  const u = K.ease.inOutSine(K.prog(t, 14.0, 19.8));
  sceneB(ctx, view({ F: 1000, camD: K.lerp(-2.7, 0.8, u), camX: K.lerp(-2.0, -0.32, u), hc: K.lerp(2.3, 1.62, u), hz: K.lerp(930, 1005, u) }), t);
}
// close, low, on his feet: the foot stops in the air at the edge of the mat
function S4(ctx, t) {
  sceneB(ctx, view({ camD: kf(t, [[19.8, 2.7], [22.4, 2.85]]), camX: -0.32, hc: 0.5, hz: 1200, F: 1000 }), t);
}
// what he sees, over his shoulder: the man bowing in prayer, his staff before him; a hand goes to his chest
function S4b(ctx, t) {
  const cam = cm(kf(t, [[22.4, 70], [25.4, 90]]), kf(t, [[22.4, 1.9], [25.4, 2.02]]), 1500);
  sceneA(ctx, cam, t, { man: prayerA(t), staff: staffFixed, pov: true });
}
// he has stepped back; he sets his jug down and stands waiting; the man goes down in prostration
function S5(ctx, t) {
  sceneB(ctx, view({ F: 1000, hz: 960, hc: 1.9, camD: kf(t, [[25.4, -0.1], [31.4, 0.35]]), camX: kf(t, [[25.4, -0.45], [31.4, -0.3]]) }), t);
}
// side view: the space between him and his staff stays empty
function S6(ctx, t) {
  const cam = cm(kf(t, [[31.4, 170], [34.4, 150]]), kf(t, [[31.4, 1.78], [34.4, 1.95]]), 1470);
  sceneA(ctx, cam, t, { man: prayerA(t), staff: staffFixed });
}
// close on his feet, still, beside the mat; his jug by him
function S6b(ctx, t) {
  sceneB(ctx, view({ camD: kf(t, [[34.4, 2.55], [37.4, 2.7]]), camX: kf(t, [[34.4, -0.4], [37.4, -0.3]]), hc: 0.5, hz: 1220, F: 1000 }), t);
}
// time passes, the light warms; the final sitting and the greeting of peace (right, left)
function S7(ctx, t) {
  const u = K.ease.inOutSine(K.prog(t, 37.4, 41.4));
  sceneB(ctx, view({ camD: K.lerp(-1.4, -0.9, u), camX: K.lerp(0.0, -0.1, u), hc: K.lerp(2.9, 2.5, u), hz: K.lerp(840, 880, u), F: 1000 }), t);
}
function S7b(ctx, t) {
  sceneB(ctx, view({ camD: kf(t, [[41.4, 1.35], [45.4, 1.6]]), camX: kf(t, [[41.4, 0.55], [45.4, 0.5]]), hc: 1.5, hz: 895, F: 1000 }), t);
}
// the prayer is over: he takes up his jug, a hand on his chest, and goes his way; the camera rises over the courtyard
function S8(ctx, t) {
  const a = passer(t), u = K.ease.inOutSine(K.prog(t, 45.4, 51.0));
  sceneB(ctx, view({ F: 1000, camD: K.lerp(0.7, -0.6, u), camX: K.lerp(-0.12, Math.max(-0.12, a.X - 0.4), K.ease.inOutSine(K.prog(t, 47.4, 51.0))), hc: K.lerp(1.65, 2.4, u), hz: K.lerp(1000, 920, u) }), t);
}
function S9(ctx, t) {
  const u = K.ease.inOutSine(K.prog(t, 51.0, 67.9));
  sceneB(ctx, view({ camD: K.lerp(-0.6, -7.5, u), camX: K.lerp(1.2, 0.0, u), hc: K.lerp(2.4, 8.0, u), hz: K.lerp(920, 520, u), F: 1000 }), t);
  flock(ctx, t, 55.0, 420, -1);
}
const SHOTS = [[0, S0, 0], [1.0, S1, 0.8], [6.0, S2, 0.5], [9.6, S2b, 0], [14.0, S3, 0.5], [19.8, S4, 0], [22.4, S4b, 0], [25.4, S5, 0.4],
  [31.4, S6, 0.5], [34.4, S6b, 0], [37.4, S7, 0.6], [41.4, S7b, 0], [45.4, S8, 0], [51.0, S9, 0.6]];
function draw(ctx, t) {
  for (const k in ANCH) delete ANCH[k];
  let i = SHOTS.length - 1;
  while (i > 0 && t < SHOTS[i][0]) i--;
  const nb = SHOTS[i + 1], pb = SHOTS[i];
  if (nb && nb[2] > 0 && t > nb[0] - nb[2] / 2) blend(ctx, t, pb[1], nb[1], K.prog(t, nb[0] - nb[2] / 2, nb[0] + nb[2] / 2));
  else if (i > 0 && pb[2] > 0 && t < pb[0] + pb[2] / 2) blend(ctx, t, SHOTS[i - 1][1], pb[1], K.prog(t, pb[0] - pb[2] / 2, pb[0] + pb[2] / 2));
  else pb[1](ctx, t);
  Object.assign(ANCH, STACK);
}
function blend(ctx, t, Af, Bf, u) {
  Af(ctx, t);
  BUFX.setTransform(1, 0, 0, 1, 0, 0); BUFX.globalAlpha = 1; BUFX.globalCompositeOperation = 'source-over'; BUFX.filter = 'none';
  BUFX.clearRect(0, 0, W, H);
  Bf(BUFX, t);
  ctx.save(); ctx.globalAlpha = K.ease.inOutSine(u); ctx.drawImage(BUF, 0, 0); ctx.restore();
}
function labelAt(key) { return ANCH[key] || null; }

export default {
  style: 'story_courtyard', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 190, bottom: 930 }, hookBias: 0.0,
  endRegion: { top: 220, bottom: 1180 }, endBias: 0.2,
  scrim: 0.42, vignette: 0.45, grain: 0.045,
};
