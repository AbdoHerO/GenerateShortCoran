// h4717 «لا يؤمن أحدكم، حتى يحب لأخيه ما يحب لنفسه» (Anas; al-Bukhari 13, Muslim 45) : STORY EPISODE for a SAYING
// (everyday situations, no named people, no claimed historical event). Built only from the hadith and its HadeethEnc
// explanation: «حتى يُحبَّ لأخيه ما يحب لنفسه من الطاعات وأنواع الخيرات في الدين والدنيا … وإنْ رأى فيه خيرًا سدَّده وأعانه»
// (he loves for his brother the good things of this world that he loves for himself, and he helps him). One day of two
// brothers in faith picking dates in a palm grove, morning to dusk:
//   0 cover   noon, in the shade of a palm-frond shelter: the man in green holds out the bigger half of his bread to his
//            brother and keeps the smaller one
//   1 hook + narrator line: morning in the grove (a water channel, young palms heavy with dates, the shelter, a well);
//            the man in green picks dates; his brother in blue comes up the path with his basket; they greet each other
//   2 «لا يؤمن أحدكم،» the day turns to noon (the sun climbs, the shadows shrink, the heat shimmers); they keep picking
//   3 «حتى يحب لأخيه» the man in green carries his basket into the cool shade of the shelter; his brother is still
//            working in the hot sun, wiping his brow; the man in green waves him over; he gives him the middle of the
//            shade and steps to its edge
//   4 at the well: he draws water, pours a cup and gives it to his brother first
//   5 «ما يحب لنفسه» they sit to eat: he breaks his one loaf, the two pieces unequal, and gives the bigger to his
//            brother (close on the hands), keeping the smaller; they eat together
//   6 afternoon: his brother's basket is full and too heavy to lift alone; he takes the other handle and they lift it
//            together (أعانه)
//   7 golden light: they carry it home between them along the channel; dusk; the hadith pages, the source, the brand.
// The Prophet ﷺ is never shown and no figure stands for him: his words are captions at the top centre, attached to no
// one; the three parts build up so the negation never stands alone. Faceless adult men only; no women, no children.
// Nothing for Allah. No text here: every string comes from render_data.
const MH = 360, GY = 300, BASE = 236, W = 1080, H = 1920;
const STEP = 0.31;
let K, D, TL, TLX, MSK, MSKX, LO, LOX, BUF, BUFX, CUR_T = 0;
const WALKS = {}, A = {};
let FARP = [], CLOUD = [], BACKP = [];

// ------------------------------------------------------------------ characters
const LOOK = {
  // the man who loves for his brother what he loves for himself: green robe, white turban, black beard
  A: { skin: '#c49a76', beard: '#20160e', robe: '#3f6b46', wrap: '#f8f3e8', wrapStyle: 'turban', trousers: '#2b4232' },
  // his brother: indigo robe, cream head-cloth, brown beard
  B: { skin: '#b4865f', beard: '#5a4030', robe: '#34507a', wrap: '#efe6d2', wrapStyle: 'ghutra', trousers: '#2a3448' },
};

// ------------------------------------------------------------------ time of day
const TOD = {
  morning: { top: '#5d84b6', mid: '#9cbad2', low: '#efd6b0', hor: '#f6c690', far: '#9aa2b6', mid1: '#8a9a6a', hazeC: '#f2d2aa', hazeA: 0.4, ground: '#cfae84', groundD: '#8e7050',
    grade: '#ffeed8', sunX: 0.13, sunY: 300, sunA: 1, star: 0, win: 0, dir: -1, rim: '#ffd8a0', rimA: 0.6, gold: 0.35, night: 0, shadowL: 1.3, dust: 0.25, heat: 0 },
  noon: { top: '#3f70b0', mid: '#84acd4', low: '#d6e2e6', hor: '#efe6d0', far: '#a8b2c0', mid1: '#90a070', hazeC: '#f6ecd6', hazeA: 0.5, ground: '#dcc096', groundD: '#a08060',
    grade: '#fff4e2', sunX: 0.66, sunY: 760, sunA: 1, star: 0, win: 0, dir: 1, rim: '#fff4d8', rimA: 0.45, gold: 0, night: 0, shadowL: 0.32, dust: 0.12, heat: 1 },
  after2: { top: '#5a7bac', mid: '#a7b4c2', low: '#f0cc98', hor: '#f4b978', far: '#a3949e', mid1: '#8a8a62', hazeC: '#f2c288', hazeA: 0.55, ground: '#d2a97c', groundD: '#977150',
    grade: '#ffd9ac', sunX: 0.86, sunY: 360, sunA: 1, star: 0, win: 0, dir: 1, rim: '#ffc080', rimA: 0.7, gold: 0.65, night: 0, shadowL: 1.3, dust: 0.5, heat: 0.2 },
  golden: { top: '#4f6aa0', mid: '#a49cb0', low: '#f4bf88', hor: '#ffb070', far: '#9a8496', mid1: '#7c7656', hazeC: '#f6b47c', hazeA: 0.58, ground: '#d4a478', groundD: '#906a4c',
    grade: '#ffcc9c', sunX: 0.86, sunY: 190, sunA: 1, star: 0, win: 0, dir: 1, rim: '#ffb46e', rimA: 0.8, gold: 0.9, night: 0, shadowL: 1.7, dust: 0.5, heat: 0 },
  sunsetR: { top: '#33457c', mid: '#86699a', low: '#ee9c78', hor: '#ffc583', far: '#7a6688', mid1: '#5e5a56', hazeC: '#f6ad7c', hazeA: 0.5, ground: '#d2a47c', groundD: '#8e6650',
    grade: '#f0b088', sunX: 0.86, sunY: 60, sunA: 1, star: 0, win: 0.2, dir: 1, rim: '#ffae6a', rimA: 0.8, gold: 1, night: 0, shadowL: 1.9, dust: 0.3, heat: 0 },
  dusk: { top: '#1c2450', mid: '#46467a', low: '#b4728a', hor: '#df9a80', far: '#4a4570', mid1: '#3a3a50', hazeC: '#b07a8c', hazeA: 0.4, ground: '#c49c80', groundD: '#7a5a4c',
    grade: '#8e86b2', sunX: 0.84, sunY: -60, sunA: 0, star: 0.3, win: 0.7, dir: 1, rim: '#ff9e70', rimA: 0.4, gold: 0.6, night: 0.5, shadowL: 0.4, dust: 0, heat: 0 },
};
const PALS = {
  morning: () => TOD.morning,
  lapse: (t) => { const P = K.palAt(t, [[7.6, TOD.morning], [11.0, TOD.noon]]); const u = K.ease.inOutSine(K.prog(t, 7.6, 11.0)); P.sunX = K.lerp(0.13, 0.66, u); P.sunY = K.lerp(300, 760, u); return P; },
  noon: () => TOD.noon,
  after: () => TOD.after2,
  home: (t) => K.palAt(t, [[37.0, TOD.after2], [41.0, TOD.golden], [47.0, TOD.sunsetR], [53.0, TOD.dusk], [58.6, TOD.dusk]]),
};

// ------------------------------------------------------------------ helpers
const look = (X, Y, z, sy, sx = 540) => { const c = { x: X, y: Y, z, hy: sy, cx: sx }; c.hz = c.hy + (-40 - c.y) * c.z; return c; };
const kk = (t, kf) => K.keys(t, kf, K.ease.inOutSine);
const io = (t, a, b) => K.ease.inOutSine(K.prog(t, a, b));
const pulse = (t, a, b, c, d) => io(t, a, b) * (1 - io(t, c, d));
const mixP = (p, q, u) => [K.lerp(p[0], q[0], u), K.lerp(p[1], q[1], u)];
const breathe = (t, ph = 0) => 0.004 * Math.sin(t * 1.9 + ph);
const REST = [[-0.02, -0.5], [0.02, -0.49]];
const CHEST = [0.065, -0.66];
const CARRY = [0.07, -0.43];
function turn(t, a, from, to, d = 0.3) {
  if (t <= a) return from; if (t >= a + d) return to;
  const u = (t - a) / d, f = K.lerp(from, to, (1 - Math.cos(Math.PI * u)) / 2);
  return Math.sign(f || to) * Math.max(0.14, Math.abs(f));
}
function toLocal(a, X, Y) { const s = MH * (a.sc || 1), f = Math.sign(a.facing) || 1; return [((X - a.X) / s) * f, (Y - a.Y) / s]; }
function walkState(who, t) {
  const ws = WALKS[who];
  if (!ws) return null;
  let cur = null;
  for (const w of ws) if (t >= w.at) cur = w;
  if (!cur) return { X: ws[0].x0, walking: null, dir: ws[0].dir, before: true };
  const tt = K.clamp(t, cur.a, cur.b), X = cur.x0 + cur.dir * cur.V * (tt - cur.a);
  return { X, walking: t > cur.a && t < cur.b ? { dist: (cur.V * (t - cur.a)) / MH } : null, dir: cur.dir, w: cur };
}
const stand = (lean, hands, head) => K.standPose({ lean, hands, headTilt: head });
function S(cam, X, Y, p = 1) { return K.proj(cam, X, Y, p); }

// ------------------------------------------------------------------ the set (world X)
const SHELTER = { X: 0, half: 235, pole: 172, roofY: GY - 410 };
const WELL = { X: 330, Y: GY - 16 };
const PALM_A = { X: -300, Y: GY - 26, h: 432, ph: 0.4 }, PALM_B = { X: 690, Y: GY - 26, h: 440, ph: 1.9 };
const YPALMS = [PALM_A, PALM_B, { X: -860, Y: GY - 44, h: 470, ph: 2.6 }, { X: 1080, Y: GY - 40, h: 460, ph: 3.3 }, { X: -1290, Y: GY - 30, h: 450, ph: 1.1 },
  { X: 1480, Y: GY - 46, h: 480, ph: 0.7 }, { X: -1720, Y: GY - 42, h: 470, ph: 2.2 }, { X: -2150, Y: GY - 34, h: 455, ph: 3.0 }, { X: -2580, Y: GY - 44, h: 470, ph: 0.2 }];
const CHAN = { y0: GY + 64, y1: GY + 94 };
const CLUSTER = (P, k) => [P.X + [-62, 8, 64][k], P.Y - P.h + 70];       // the date clusters hang under the crown
// picking: the hand goes up to a cluster, plucks, comes down to the basket at the feet; `per` s a cycle
function pickHands(a, t, P, basketX, ph, per = 2.4) {
  const u = ((t + ph) % per) / per;
  const cl = toLocal(a, CLUSTER(P, a.facing > 0 ? 1 : 1)[0] + (a.facing > 0 ? -16 : 16), P.Y - P.h + 84);
  const bk = toLocal(a, basketX, GY - 0.1 * MH);
  const up = io(u, 0.02, 0.3) * (1 - io(u, 0.5, 0.66)), down = io(u, 0.55, 0.72) * (1 - io(u, 0.85, 0.98));
  const pluck = 0.025 * Math.sin(u * Math.PI * 18) * pulse(u, 0.3, 0.33, 0.45, 0.5);
  const hn = mixP(mixP(REST[1], [cl[0], cl[1] + pluck], up), [bk[0], bk[1]], down);
  const hf = mixP(REST[0], [cl[0] - 0.03, cl[1] + 0.05], up * 0.8);
  return { hands: [hf, hn], lean: 0.55 * down - 0.04 * up, head: -0.16 * up + 0.16 * down };
}

// ------------------------------------------------------------------ actors
// A: the man in green
function stateA(t) {
  const a = { who: 'A', X: -240, Y: GY, sc: 1, facing: -1, look: LOOK.A, on: true };
  let lean = 0.01, head = breathe(t), hands = [REST[0], REST[1].slice()];
  if (t < 10.0) {
    // picking dates from the low clusters of his palm; at 5.6 he turns and greets his brother
    const g = pulse(t, 5.35, 5.6, 6.5, 6.8);
    const pk = pickHands(a, t, PALM_A, -320, 0.4, 2.2);
    a.facing = turn(t, 5.55, -1, 1, 0.3); if (t > 6.5) a.facing = turn(t, 6.5, 1, -1, 0.3);
    const gh = [REST[0], mixP(REST[1], [0.13, -0.97], pulse(t, 5.7, 5.95, 6.25, 6.5))];
    a.pose = stand(lean + pk.lean * (1 - g), [mixP(pk.hands[0], gh[0], g), mixP(pk.hands[1], gh[1], g)], head + pk.head * (1 - g) + 0.02 * g); return a;
  }
  if (t < 12.0) {
    // he lifts his full basket and carries it to the shelter
    const ws = walkState('A', t);
    if (t < 10.6) {
      const bend = pulse(t, 10.0, 10.2, 10.3, 10.5);
      hands[1] = mixP(toLocal(a, -320, GY - 0.1 * MH), CARRY, io(t, 10.25, 10.5)); lean += 0.5 * bend;
      a.facing = turn(t, 10.3, -1, 1, 0.25); a.basket = t > 10.28; a.pose = stand(lean, hands, head); return a;
    }
    a.X = ws.X; a.facing = 1; a.basket = true;
    const p = K.walkPose(ws.walking ? ws.walking.dist : 0, { lean: 0.06 }); p.hands[1] = CARRY; a.pose = p; return a;
  }
  if (t < 19.6) {
    a.X = -40; a.facing = 1;
    if (t < 13.3) {
      // he sets the basket down in the shade, straightens, looks up at the roof of fronds; a hand on his chest
      const bend = pulse(t, 12.0, 12.25, 12.35, 12.6);
      a.facing = turn(t, 12.0, 1, -1, 0.2);
      hands[1] = bend > 0 || t < 12.3 ? mixP(CARRY, toLocal(a, -112, GY - 0.12 * MH), io(t, 12.0, 12.3)) : REST[1];
      if (t > 12.3) hands[1] = mixP(toLocal(a, -112, GY - 0.12 * MH), REST[1], io(t, 12.3, 12.6));
      lean += 0.45 * bend; head += -0.14 * pulse(t, 12.65, 12.9, 13.0, 13.25);
      a.basket = t < 12.32; a.pose = stand(lean, hands, head); return a;
    }
    a.facing = turn(t, 13.3, -1, 1, 0.3);
    // he waves his brother over (the hand beckons twice)
    const bk = pulse(t, 14.6, 14.8, 15.45, 15.65), wv = Math.sin((t - 14.7) * Math.PI * 2 * 1.6);
    hands[1] = mixP(REST[1], [0.17 + 0.05 * wv, -0.74 + 0.04 * wv], bk);
    head += -0.02 * bk;
    if (t >= 17.0) {
      // he steps back to the edge of the shade and gives him the middle with an open hand; a hand on his chest
      const ws = walkState('A', t); a.X = ws.X;
      if (ws.walking) { const p = K.walkPose(ws.walking.dist * 0.6, { lean: -0.02, stride: 0.4 }); return { ...a, pose: p }; }
      const give = pulse(t, 17.45, 17.8, 18.3, 18.6);
      hands[1] = mixP(REST[1], [0.24, -0.5], give);
      hands[1] = mixP(hands[1], CHEST, pulse(t, 18.6, 18.9, 19.2, 19.5));
      lean += 0.05 * give; head += 0.05 * give;
    }
    a.pose = stand(lean, hands, head); return a;
  }
  if (t < 25.4) {
    // to the well: he draws water, pours a cup, turns and gives it to his brother first
    const ws = walkState('A', t); a.X = ws.X; a.Y = t < 21.3 ? GY + 16 * io(t, 19.6, 20.0) * (1 - io(t, 20.9, 21.3)) : GY;
    if (ws.walking) { a.facing = 1; a.pose = K.walkPose(ws.walking.dist, { lean: 0.05 }); return a; }
    a.facing = 1;
    if (t < 22.6) {
      const ph = (t - 21.3) * K.TAU / 0.9;
      hands = [[0.2, -0.8 - 0.1 * Math.sin(ph + 1.6)], [0.22, -0.8 + 0.1 * Math.sin(ph + 1.6)]];
      lean += -0.04 + 0.04 * Math.sin(ph); head += -0.08;
      a.rope = true; a.pose = stand(lean, hands, head); return a;
    }
    if (t < 23.3) {
      // the bucket in his near hand, the cup in the other: he pours
      const tilt = io(t, 22.7, 22.9) * (1 - io(t, 23.15, 23.3));
      hands = [[0.2, -0.5], [0.27, -0.6 + 0.02 * tilt]]; head += 0.1;
      a.bucket = tilt; a.cup = 'far'; a.pose = stand(lean + 0.04, hands, head); return a;
    }
    a.facing = turn(t, 23.3, 1, -1, 0.3);
    const off = io(t, 23.5, 23.8) * (1 - io(t, 23.95, 24.25));
    hands[1] = mixP([0.1, -0.52], [0.15, -0.55], off);
    hands[1] = mixP(hands[1], CHEST, io(t, 24.2, 24.6));
    a.cup = t < 23.95 ? 'near' : null; head += 0.03 + 0.04 * off; lean += 0.04 * off;
    a.pose = stand(lean, hands, head); return a;
  }
  if (t < 33.4) return eaterA(a, t);
  {
    // afternoon: he comes to help with the heavy basket; they lift it together and carry it home between them
    const ws = walkState('A', t); a.X = ws.X;
    if (t < 35.2) { a.X = 370; a.facing = 1; a.pose = stand(lean, hands, head + 0.04 * pulse(t, 34.4, 34.6, 35.0, 35.2)); return a; }
    if (ws.walking && t < 36) { a.facing = 1; a.pose = K.walkPose(ws.walking.dist, { lean: 0.05 }); return a; }
    if (t < 37.4) {
      a.facing = turn(t, 36.85, 1, -1, 0.35);
      const bend = pulse(t, 35.8, 36.1, 36.2, 36.6);
      const hl = toLocal(a, HANDLE_L(t)[0], HANDLE_L(t)[1]);
      hands[1] = mixP(REST[1], hl, io(t, 35.75, 36.05));
      if (t >= 36.85) { const hb = toLocal(a, HANDLE_L(t)[0], HANDLE_L(t)[1]); hands = t < 37.0 ? [REST[0], hb] : [hb, REST[1]]; }
      lean += 0.5 * bend; a.pose = stand(lean, hands, head); return a;
    }
    a.facing = -1;
    const p = K.walkPose(ws.walking ? ws.walking.dist : 0, { lean: 0.06, swing: 0.25 });
    p.hands = [toLocal(a, HANDLE_L(t)[0], HANDLE_L(t)[1]), p.hands[1]]; a.pose = p; return a;
  }
  a.pose = stand(lean, hands, head); return a;
}
// B: the man in indigo
function stateB(t) {
  const a = { who: 'B', X: 600, Y: GY - 6, sc: 1, facing: 1, look: LOOK.B, on: true };
  let lean = 0.01, head = breathe(t, 1.4), hands = [REST[0], REST[1].slice()];
  if (t < 7.2) {
    const ws = walkState('B', t); a.X = ws.X; a.facing = -1;
    if (t < 5.4) { a.on = t > 3.2; a.basket = true; const p = K.walkPose(ws.walking ? ws.walking.dist : 0, { lean: 0.05 }); p.hands[1] = CARRY; a.pose = p; return a; }
    // he greets his brother, then turns to his palm and sets his basket down
    const g = pulse(t, 5.6, 5.85, 6.25, 6.5);
    hands[1] = mixP(CARRY, [0.13, -0.97], g);
    a.facing = turn(t, 6.55, -1, 1, 0.3);
    const bend = pulse(t, 6.75, 6.95, 7.0, 7.2);
    if (t > 6.6) hands[1] = mixP(CARRY, toLocal(a, BBASKET.X, GY - 0.1 * MH), io(t, 6.7, 6.95));
    lean += 0.45 * bend; a.basket = t < 7.0; a.pose = stand(lean, hands, head); return a;
  }
  if (t < 15.2) {
    a.X = 600; a.facing = 1;
    if (t >= 13.2 && t < 15.2) {
      // in the hot sun: he wipes his brow, looks up into the glare, then turns: his brother is calling him over
      const wipe = pulse(t, 13.35, 13.6, 13.85, 14.05), dx = 0.03 * Math.sin((t - 13.6) * 12);
      hands[1] = mixP(REST[1], [0.09 + dx, -0.92], wipe);
      head += 0.06 * wipe - 0.12 * pulse(t, 13.95, 14.1, 14.2, 14.35);
      a.facing = turn(t, 14.3, 1, -1, 0.3);
      if (t > 14.6) { hands[1] = mixP(REST[1], CHEST, pulse(t, 14.9, 15.1, 15.15, 15.2)); }
      a.pose = stand(lean + 0.03, hands, head); return a;
    }
    const pk = pickHands(a, t, PALM_B, BBASKET.X, 1.3, 2.4);
    a.pose = stand(lean + pk.lean, pk.hands, head + pk.head + 0.03); return a;
  }
  if (t < 19.6) {
    // he comes into the shade; his brother gives him the middle; a hand on his chest
    const ws = walkState('B', t); a.X = ws.X; a.facing = -1; a.Y = GY - 6;
    if (ws.walking) { a.pose = K.walkPose(ws.walking.dist, { lean: 0.05 }); return a; }
    const th = pulse(t, 18.35, 18.6, 19.0, 19.3);
    hands[1] = mixP(REST[1], CHEST, th); head += 0.08 * th - 0.06 * pulse(t, 18.1, 18.25, 18.35, 18.5);
    a.pose = stand(lean, hands, head); return a;
  }
  if (t < 25.4) {
    a.facing = turn(t, 20.2, -1, 1, 0.35); const ws = walkState('B', t); a.X = ws.X;
    if (ws.walking) { a.facing = 1; a.pose = K.walkPose(ws.walking.dist * 0.7, { lean: 0.03, stride: 0.45 }); return a; }
    if (t >= 23.45) {
      // he takes the cup and drinks
      const take = io(t, 23.6, 23.9), drink = io(t, 24.0, 24.35) * (1 - io(t, 24.9, 25.2));
      hands[1] = mixP(REST[1], [0.15, -0.55], take);
      hands[1] = mixP(hands[1], [0.09, -0.84], drink);
      head += -0.12 * drink;
      a.cup = t >= 23.95 ? 'near' : null;
    }
    a.pose = stand(lean, hands, head); return a;
  }
  if (t < 33.4) return eaterB(a, t);
  if (t < 37.4) {
    // his basket is full: he tries to lift it alone, it is too heavy; then they lift it together
    a.X = 625; a.facing = -1;
    const bk = toLocal(a, BASKET2.X + 0.03 * MH, GY - 0.1 * MH);
    const try1 = pulse(t, 33.8, 34.2, 34.9, 35.3), strain = pulse(t, 34.25, 34.4, 34.8, 34.95);
    const lift = io(t, 36.1, 36.6);
    if (t < 35.6) {
      hands = [mixP(REST[0], [bk[0] - 0.04, bk[1]], try1), mixP(REST[1], [bk[0], bk[1] - 0.04 * strain + 0.012 * Math.sin(t * 40) * strain], try1)];
      lean += 0.55 * try1 - 0.08 * strain; head += 0.1 * try1;
      // he straightens, a hand on his back
      hands[0] = mixP(hands[0], [-0.09, -0.56], pulse(t, 35.35, 35.5, 35.8, 36.0));
    } else {
      a.X = K.lerp(625, 650, io(t, 35.9, 36.4));
      const hr = toLocal(a, HANDLE_R(t)[0], HANDLE_R(t)[1]);
      hands[1] = mixP(REST[1], hr, io(t, 35.6, 35.95));
      lean += 0.5 * pulse(t, 35.6, 35.95, 36.1, 36.6);
    }
    a.pose = stand(lean, hands, head); return a;
  }
  const ws = walkState('B', t); a.X = ws.X; a.facing = -1;
  const p = K.walkPose(ws.walking ? ws.walking.dist : 0, { lean: 0.06, swing: 0.25 });
  p.hands = [p.hands[0], toLocal(a, HANDLE_R(t)[0], HANDLE_R(t)[1])]; a.pose = p; return a;
}
// the meal: sitting on the mat in the shade
const BUNDLE = { X: 20, Y: GY + 12 };
const AS = -55, BS = 95;
function eaterA(a, t) {
  a.X = AS; a.Y = GY; a.facing = 1;
  const un = pulse(t, 25.55, 25.8, 26.2, 26.45), wig = 0.015 * Math.sin(t * 22) * un;
  const bl = toLocal(a, BUNDLE.X, BUNDLE.Y - 0.05 * MH);
  let hn = mixP([0.18, -0.18], [bl[0], bl[1] + wig], un), hf = mixP([0.16, -0.17], [bl[0] - 0.04, bl[1] - wig], un);
  // the loaf in both hands; he breaks it in two
  const hold = io(t, 26.3, 26.55), brk = io(t, 26.6, 26.95);
  hn = mixP(hn, mixP([0.24, -0.32], [0.29, -0.31], brk), hold); hf = mixP(hf, mixP([0.22, -0.33], [0.14, -0.29], brk), hold);
  // he holds out the bigger piece to his brother; the smaller stays in his other hand
  const off = io(t, 27.4, 27.95) * (1 - io(t, 28.15, 28.5));
  const toB = toLocal(a, -55 + 0.3 * MH, GY - 0.25 * MH);
  hn = mixP(hn, toB, off);
  if (t > 28.15) hn = mixP(toB, [0.18, -0.2], io(t, 28.15, 28.5));
  a.loaf = t >= 26.3 && t < 26.6 ? 'whole' : null;
  a.bigP = t >= 26.6 && t < 28.2; a.smallP = t >= 26.6;
  let lean = 0.06 + 0.2 * un + 0.12 * off, head = 0.06 + 0.1 * un + 0.12 * pulse(t, 26.95, 27.1, 27.3, 27.45) + breathe(t);
  if (t > 28.8) { const e = eat(t, 0.0); hf = mixP([0.14, -0.29], [0.07, -0.5], e); lean += 0.02 * e; head -= 0.03 * e; }
  a.pose = K.sitPose({ lean, hands: [hf, hn], headTilt: head });
  return a;
}
function eaterB(a, t) {
  a.X = BS; a.Y = GY; a.facing = -1;
  const take = io(t, 27.9, 28.2), chest = pulse(t, 28.55, 28.8, 29.2, 29.45);
  const fromA = toLocal(a, -55 + 0.3 * MH, GY - 0.25 * MH);
  let hn = mixP([0.18, -0.18], fromA, take * (1 - io(t, 28.3, 28.6)));
  if (t > 28.3) hn = mixP(fromA, [0.2, -0.26], io(t, 28.3, 28.6));
  let hf = mixP([0.16, -0.17], [0.07, -0.42], chest);
  a.bigP = t >= 28.2;
  let lean = 0.06 + 0.08 * take, head = 0.05 + 0.08 * chest + 0.04 * pulse(t, 26.6, 26.9, 27.6, 27.9) + breathe(t, 1.1);
  if (t > 29.5) { const e = eat(t, 1.3); hn = mixP([0.2, -0.26], [0.07, -0.5], e); head -= 0.03 * e; }
  a.pose = K.sitPose({ lean, hands: [hf, hn], headTilt: head });
  return a;
}
function eat(t, ph) { const u = ((t - 28.8 + ph) % 2.6) / 2.6; return u < 0.3 ? Math.sin(Math.PI * u / 0.3) : 0; }
// the heavy basket (afternoon): on the ground, then carried between them
const BBASKET = { X: 655 }, BASKET2 = { X: 560 };
function basket2At(t) {
  // world centre of the basket at time t (the bottom of its body)
  if (t < 36.1) return [BASKET2.X, GY + 4 - (t > 34.3 && t < 34.95 ? 0.03 * MH * pulse(t, 34.3, 34.5, 34.75, 34.95) : 0)];
  const lift = io(t, 36.1, 36.6);
  if (t < 37.4) return [BASKET2.X, K.lerp(GY + 4, GY - 0.36 * MH, lift)];
  const a = walkState('A', t);
  return [a.X + 90, GY - 0.36 * MH + 0.008 * MH * Math.sin(t * 11)];
}
const HANDLE_L = (t) => { const b = basket2At(t); return [b[0] - 36, b[1] - 0.1 * MH]; };
const HANDLE_R = (t) => { const b = basket2At(t); return [b[0] + 36, b[1] - 0.1 * MH]; };

// ------------------------------------------------------------------ props
function date(ctx, x, y, r, col = '#c8501e') {
  ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(x, y, r * 0.75, r, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = K.rgba('#ffe0b0', 0.35); ctx.beginPath(); ctx.ellipse(x - r * 0.25, y - r * 0.35, r * 0.22, r * 0.3, 0, 0, K.TAU); ctx.fill();
}
// a woven basket of dates (handle up when carried); x, y = the middle of its rim; s = body px
function basket(ctx, x, y, s, handle, full = 1, big = 1) {
  const w = 0.2 * s * big, h = 0.085 * s * big;
  ctx.save(); ctx.translate(x, y);
  if (handle) { ctx.strokeStyle = '#7a5530'; ctx.lineWidth = Math.max(1.5, 0.012 * s); ctx.beginPath(); ctx.ellipse(0, -h * 0.25, w * 0.32, h * 1.05, 0, Math.PI, 0); ctx.stroke(); }
  const dc = ['#c8501e', '#e07a2a', '#a83a18', '#e8a83a'];
  const n = Math.round(13 * full);
  for (let k = 0; k < n; k++) { const u = (k % 7) / 6 - 0.5, row = k >= 7 ? 1 : 0; ctx.fillStyle = dc[k % 4]; ctx.beginPath(); ctx.ellipse(u * w * 0.78 + row * w * 0.06, -h * 0.28 - row * h * 0.28 - Math.cos(u * 2) * h * 0.12, w * 0.06, w * 0.075, u, 0, K.TAU); ctx.fill(); }
  const g = ctx.createLinearGradient(0, -h * 0.3, 0, h * 0.6); g.addColorStop(0, '#c99a58'); g.addColorStop(1, '#8a6232');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-w / 2, -h * 0.3); ctx.lineTo(w / 2, -h * 0.3); ctx.quadraticCurveTo(w * 0.46, h * 0.55, w * 0.3, h * 0.62); ctx.lineTo(-w * 0.3, h * 0.62); ctx.quadraticCurveTo(-w * 0.46, h * 0.55, -w / 2, -h * 0.3); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = K.rgba('#5a3a1a', 0.55); ctx.lineWidth = Math.max(1, 0.004 * s);
  for (let k = 1; k < 4; k++) { const yy = -h * 0.3 + (k * h * 0.92) / 4; ctx.beginPath(); ctx.moveTo(-w * (0.5 - 0.05 * k), yy); ctx.lineTo(w * (0.5 - 0.05 * k), yy); ctx.stroke(); }
  for (let k = -4; k <= 4; k++) { ctx.beginPath(); ctx.moveTo((k / 9) * w, -h * 0.3); ctx.lineTo((k / 9) * w * 0.7, h * 0.6); ctx.stroke(); }
  if (!full) { ctx.fillStyle = '#b08448'; ctx.beginPath(); ctx.ellipse(0, -h * 0.3, w / 2, h * 0.12, 0, 0, K.TAU); ctx.fill(); }
  ctx.restore();
}
// the big basket with two handles (carried between them)
function bigBasket(ctx, cam, t) {
  const [bx, by] = basket2At(t), [x, y, z] = S(cam, bx, by), s = MH * z;
  if (x < -300 || x > W + 300) return;
  const w = 0.2 * s, h = 0.16 * s;
  if (by > GY - 10) { ctx.save(); ctx.globalAlpha = 0.4; ctx.drawImage(K.glowSprite('#1a0e06'), x - w * 0.7, y - 0.02 * s, w * 1.4, 0.05 * s); ctx.restore(); }
  else { const [gx, gy] = S(cam, bx, GY + 4); ctx.save(); ctx.globalAlpha = 0.25; ctx.drawImage(K.glowSprite('#1a0e06'), gx - w * 0.6, gy - 0.02 * s, w * 1.2, 0.04 * s); ctx.restore(); }
  const dc = ['#c8501e', '#e07a2a', '#a83a18', '#e8a83a'];
  for (let k = 0; k < 22; k++) { const u = (k % 8) / 7 - 0.5, row = Math.floor(k / 8); ctx.fillStyle = dc[k % 4]; ctx.beginPath(); ctx.ellipse(x + u * w * 0.8 + row * w * 0.04, y - h - row * h * 0.12 - Math.cos(u * 2.2) * h * 0.14, w * 0.05, w * 0.065, u, 0, K.TAU); ctx.fill(); }
  const g = ctx.createLinearGradient(0, y - h, 0, y); g.addColorStop(0, '#c99a58'); g.addColorStop(1, '#7a5428');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - w / 2, y - h); ctx.lineTo(x + w / 2, y - h); ctx.quadraticCurveTo(x + w * 0.46, y - h * 0.1, x + w * 0.32, y); ctx.lineTo(x - w * 0.32, y); ctx.quadraticCurveTo(x - w * 0.46, y - h * 0.1, x - w / 2, y - h); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = K.rgba('#5a3a1a', 0.5); ctx.lineWidth = Math.max(1, 0.004 * s);
  for (let k = 1; k < 5; k++) { const yy = y - h + (k * h) / 5; ctx.beginPath(); ctx.moveTo(x - w * (0.5 - 0.03 * k), yy); ctx.lineTo(x + w * (0.5 - 0.03 * k), yy); ctx.stroke(); }
  // rope handles at both sides
  ctx.strokeStyle = '#6a4a2a'; ctx.lineWidth = Math.max(1.5, 0.01 * s);
  for (const sg of [-1, 1]) { ctx.beginPath(); ctx.ellipse(x + sg * (w / 2 + 0.008 * s), y - h * 0.82, 0.018 * s, 0.03 * s, 0, 0, K.TAU); ctx.stroke(); }
}
// a flat round loaf held up face-on: 'whole', or torn in two along a ragged line: 'big' (about two thirds) and 'small'
// (the remaining third); f flips it with the holder's facing
function bread(ctx, x, y, r, kind = 'whole', f = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(f, 1);
  const c = 0.38 * r;                                   // the torn line (x = c, ragged)
  const torn = (dir) => { const pts = []; for (let k = 0; k <= 10; k++) { const yy = -r + (2 * r * k) / 10, dx = (K.rnd(k, 451) - 0.5) * 0.16 * r; pts.push([c + dx, yy]); } return dir > 0 ? pts : pts.reverse(); };
  const ang = Math.acos(c / r);
  const path = () => {
    ctx.beginPath();
    if (kind === 'whole') { ctx.arc(0, 0, r, 0, K.TAU); return; }
    if (kind === 'big') { ctx.arc(0, 0, r, ang, K.TAU - ang); for (const [px, py] of torn(1)) ctx.lineTo(px, py); ctx.closePath(); return; }
    ctx.arc(0, 0, r, -ang, ang); for (const [px, py] of torn(-1)) ctx.lineTo(px, py); ctx.closePath();
  };
  if (kind === 'small') ctx.translate(0.22 * r, 0);
  ctx.save(); ctx.globalAlpha *= 0.3; ctx.fillStyle = '#2a1608'; ctx.translate(0.05 * r, 0.06 * r); path(); ctx.fill(); ctx.restore();
  path(); ctx.fillStyle = '#c98c4a'; ctx.fill();
  ctx.save(); path(); ctx.clip();
  ctx.fillStyle = '#e6b06a'; ctx.beginPath(); ctx.arc(-0.04 * r, -0.04 * r, r * 0.8, 0, K.TAU); ctx.fill();
  ctx.fillStyle = K.rgba('#9a5e2a', 0.55);
  for (let k = 0; k < 9; k++) { ctx.beginPath(); ctx.arc((K.rnd(k, 461) - 0.5) * 1.3 * r, (K.rnd(k, 462) - 0.5) * 1.3 * r, r * (0.05 + 0.04 * K.rnd(k, 463)), 0, K.TAU); ctx.fill(); }
  if (kind !== 'whole') { ctx.strokeStyle = '#f6e2bc'; ctx.lineWidth = 0.12 * r; ctx.beginPath(); torn(1).forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py))); ctx.stroke(); }
  ctx.restore();
  ctx.restore();
}
function cup(ctx, x, y, h) {
  ctx.fillStyle = '#9a5a36'; ctx.beginPath(); ctx.moveTo(x - h * 0.42, y - h); ctx.lineTo(x + h * 0.42, y - h); ctx.lineTo(x + h * 0.32, y); ctx.lineTo(x - h * 0.32, y); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#6a8a9a'; ctx.beginPath(); ctx.ellipse(x, y - h, h * 0.42, h * 0.1, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = K.rgba('#ffffff', 0.18); ctx.fillRect(x - h * 0.3, y - h * 0.9, h * 0.1, h * 0.75);
}
function bucket(ctx, x, y, s, tilt) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(-1.1 * tilt);
  ctx.fillStyle = '#6a4a2e'; ctx.beginPath(); ctx.moveTo(-0.05 * s, -0.02 * s); ctx.lineTo(0.05 * s, -0.02 * s); ctx.lineTo(0.04 * s, 0.06 * s); ctx.lineTo(-0.04 * s, 0.06 * s); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#3a2a1a'; ctx.lineWidth = Math.max(1, 0.006 * s); ctx.beginPath(); ctx.ellipse(0, -0.02 * s, 0.05 * s, 0.012 * s, 0, 0, K.TAU); ctx.stroke();
  ctx.restore();
}
// the cloth bundle on the mat (untied at 26.3)
function bundle(ctx, cam, t) {
  if (t < 25.0 || t >= 33.6) return;
  const [x, y, z] = S(cam, BUNDLE.X, BUNDLE.Y), r = 0.07 * MH * z, open = io(t, 26.0, 26.4);
  ctx.save(); ctx.globalAlpha = 0.35; ctx.drawImage(K.glowSprite('#1a0e06'), x - r * 2.2, y - r * 0.4, r * 4.4, r * 0.8); ctx.restore();
  ctx.fillStyle = '#efe6d2';
  ctx.beginPath(); ctx.ellipse(x, y - r * 0.15, r * (1.2 + 0.9 * open), r * (0.5 - 0.25 * open), 0, 0, K.TAU); ctx.fill();
  if (open < 0.9) {
    ctx.beginPath(); ctx.ellipse(x, y - r * 0.55, r * 0.85 * (1 - open), r * 0.6 * (1 - open), 0, 0, K.TAU); ctx.fill();
    ctx.fillStyle = '#d8ccb0'; ctx.beginPath(); ctx.moveTo(x - r * 0.2, y - r * 1.05); ctx.lineTo(x + r * 0.3, y - r * 1.3 * (1 - open)); ctx.lineTo(x + r * 0.15, y - r * 0.9); ctx.closePath(); ctx.fill();
  }
  if (open > 0.5) {
    // a few dates left on the cloth
    for (let k = 0; k < 5; k++) date(ctx, x + (k - 2) * r * 0.35, y - r * 0.28 - (k % 2) * r * 0.08, r * 0.12, ['#c8501e', '#e07a2a', '#a83a18'][k % 3]);
  }
}

// ------------------------------------------------------------------ the grove
function sky(ctx, t, P, cam) {
  const hz = cam.hz;
  const g = ctx.createLinearGradient(0, Math.min(0, hz - 1500), 0, hz);
  g.addColorStop(0, P.top); g.addColorStop(0.5, P.mid); g.addColorStop(0.86, P.low); g.addColorStop(1, P.hor);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, Math.max(0, hz + 2));
  ctx.fillStyle = P.hor; ctx.fillRect(0, hz, W, H - hz);
  if (P.star > 0.01) K.stars(ctx, t, { n: 160, y0: 0, y1: hz - 80, a: P.star, seed: 47, ox: -cam.x * 0.02 });
  if (P.sunA > 0.01) {
    const sx = P.sunX * W, sy = hz - P.sunY;
    K.sun(ctx, sx, sy, 34, P.sunA * K.clamp((hz + 30 - sy) / 120), { col: '#fff4d8', halo: K.mix('#ffd9a0', '#ff9a5a', P.gold) });
  }
  const w = 2400, h = 820, sc = 1 + (cam.z - 1) * 0.04, y = hz - 230 - h * sc, off = -(((t * 9 + cam.x * 0.04) % w) + w) % w;
  const wn = P.night, wg = P.gold * (1 - wn);
  ctx.save();
  for (const [c, a] of [[CLOUD[0], 0.8 * (1 - wn) * (1 - 0.5 * P.heat)], [CLOUD[1], 0.85 * wg], [CLOUD[2], 0.7 * wn]]) {
    if (a <= 0.01) continue;
    ctx.globalAlpha = a;
    for (let x = off; x < W; x += w * sc) ctx.drawImage(c, x, y, w * sc + 1, h * sc);
  }
  ctx.restore();
}
function palmShape(ctx, x, y, h, sway, col, trunkCol) {
  ctx.save(); ctx.strokeStyle = trunkCol || col; ctx.lineCap = 'round';
  ctx.lineWidth = Math.max(1.5, h * 0.045);
  const tx = x + sway * h * 0.12, ty = y - h;
  ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + sway * h * 0.02, y - h * 0.5, tx, ty); ctx.stroke();
  ctx.fillStyle = col;
  for (let k = 0; k < 8; k++) {
    const a = -Math.PI / 2 + (k / 7 - 0.5) * 3.4 + sway * 0.08, L = h * (0.34 + 0.06 * (k % 3));
    const ex = tx + Math.cos(a) * L, ey = ty + Math.sin(a) * L * 0.6 + L * 0.25;
    ctx.beginPath(); ctx.moveTo(tx, ty);
    ctx.quadraticCurveTo(tx + Math.cos(a) * L * 0.6, ty + Math.sin(a) * L * 0.6 - L * 0.12, ex, ey);
    ctx.quadraticCurveTo(tx + Math.cos(a) * L * 0.5, ty + Math.sin(a) * L * 0.5 + L * 0.02, tx, ty + 2); ctx.fill();
  }
  ctx.restore();
}
function far(ctx, cam, t, P) {
  const hz = cam.hz, zp = 1 + (cam.z - 1) * 0.08;
  ctx.fillStyle = P.far; ctx.beginPath(); ctx.moveTo(0, hz + 4);
  for (let sx = 0; sx <= W + 10; sx += 10) { const X = (sx - cam.cx) / zp + cam.x * 0.08; ctx.lineTo(sx, hz - (30 + 70 * K.fbm1(X / 800, 15, 3) + 30 * K.fbm1(X / 230, 16, 2)) * zp); }
  ctx.lineTo(W, hz + 4); ctx.closePath(); ctx.fill();
  K.haze(ctx, hz - 10, 70, P.hazeC, P.hazeA);
  // far palm groves (two depths)
  for (const [pp, k0, ofs] of [[0.18, 0.45, 0], [0.34, 0.75, 77]]) {
    const zp2 = 1 + (cam.z - 1) * pp, col = K.mix(P.far, P.mid1, k0);
    for (const p of FARP) {
      const sx = cam.cx + (p.X + ofs - cam.x * pp) * zp2; if (sx < -80 || sx > W + 80) continue;
      palmShape(ctx, sx, hz + 8 + 14 * k0 * zp2, p.h * zp2 * (0.8 + 0.5 * k0), 0.5 * Math.sin(p.i + t * 0.4 * k0), col);
    }
  }
  K.haze(ctx, hz + 10, 60, P.hazeC, P.hazeA * 0.6);
}
// the low mud wall at the back of the grove, and the tall palms behind it
function backWall(x, cam, t, P) {
  for (const p of BACKP) {
    const [px, py, z] = S(cam, p.X, BASE - 20), h = p.h * z;
    if (px < -400 || px > W + 400) continue;
    const sway = Math.sin(t * 0.7 + p.ph) * 0.5 + Math.sin(t * 1.7 + p.ph) * 0.2;
    const trunk = K.mix('#7a5a3c', '#22202e', P.night), leaf = K.mix('#55703c', '#141c26', P.night), leafD = K.shade(leaf, -0.25);
    const tx = px + 14 * z + sway * 6 * z, ty = py - h;
    x.save(); x.lineCap = 'round'; x.strokeStyle = trunk; x.lineWidth = 20 * z;
    x.beginPath(); x.moveTo(px, py); x.quadraticCurveTo(px + 24 * z, py - h * 0.5, tx, ty); x.stroke();
    for (let k = 0; k < 11; k++) {
      const a = -Math.PI / 2 + (k / 10 - 0.5) * 3.6 + sway * 0.05 * (k % 2 ? 1 : -1), L = (150 + 36 * (k % 3)) * z;
      const ex = tx + Math.cos(a) * L, ey = ty + Math.sin(a) * L * 0.55 + L * 0.32;
      x.fillStyle = k % 2 ? leaf : leafD;
      x.beginPath(); x.moveTo(tx, ty);
      x.quadraticCurveTo(tx + Math.cos(a) * L * 0.6, ty + Math.sin(a) * L * 0.6 - L * 0.16, ex, ey);
      x.quadraticCurveTo(tx + Math.cos(a) * L * 0.5, ty + Math.sin(a) * L * 0.5 + L * 0.03, tx, ty + 4 * z); x.fill();
    }
    x.restore();
  }
  K.drawLayer(x, cam, { variants: [A.wall], p: 1, x0: -2400, y0: BASE - 170, tile: true }, 0);
}
function ground(x, cam, t, P) {
  const yb = S(cam, 0, BASE)[1];
  const g = x.createLinearGradient(0, yb, 0, H);
  g.addColorStop(0, K.shade(P.ground, 0.02)); g.addColorStop(0.4, P.ground); g.addColorStop(1, P.groundD);
  x.fillStyle = g; x.fillRect(0, yb - 2, W, H - yb + 2);
  const z = cam.z, Xa = cam.x - cam.cx / z - 100, Xb = cam.x + (W - cam.cx) / z + 100;
  // furrows of the grove and pebbles
  for (const [Y, a] of [[BASE + 40, 0.1], [BASE + 85, 0.12], [GY + 30, 0.1], [GY + 140, 0.08]]) {
    x.strokeStyle = K.rgba('#6a4a30', a); x.lineWidth = 5 * z; x.beginPath();
    for (let sx = -20; sx <= W + 20; sx += 20) { const X = (sx - cam.cx) / z + cam.x; const yy = S(cam, X, Y + 5 * Math.sin(X / 260))[1]; sx === -20 ? x.moveTo(sx, yy) : x.lineTo(sx, yy); }
    x.stroke();
  }
  for (let i = Math.floor(Xa / 30); i < Xb / 30; i++) {
    const X = i * 30 + K.rr(i, 55, 0, 26), Y = BASE + 20 + Math.pow(K.rnd(i, 56), 1.3) * 560;
    if (Y > CHAN.y0 - 6 && Y < CHAN.y1 + 6) continue;
    const [px, py] = S(cam, X, Y), r = (2 + 4 * K.rnd(i, 57)) * z;
    if (py > H + 10) continue;
    x.fillStyle = K.rgba(K.rnd(i, 58) < 0.5 ? '#6a4a30' : '#f4e2c4', 0.28 + 0.2 * K.rnd(i, 59));
    x.beginPath(); x.ellipse(px, py, r * 1.6, r * 0.7, 0, 0, K.TAU); x.fill();
  }
  // the water channel along the front, with grass on its banks
  const [, c0] = S(cam, 0, CHAN.y0), [, c1] = S(cam, 0, CHAN.y1);
  if (c0 < H + 20) {
    x.fillStyle = K.mix('#6a5034', '#20202e', P.night); x.fillRect(0, c0 - 4 * z, W, c1 - c0 + 8 * z);
    const wg = x.createLinearGradient(0, c0, 0, c1); wg.addColorStop(0, K.mix(P.mid, '#3f6f7a', 0.55)); wg.addColorStop(1, K.mix(P.top, '#2f5560', 0.5));
    x.fillStyle = wg; x.fillRect(0, c0, W, c1 - c0);
    x.strokeStyle = K.rgba('#ffffff', 0.35 * (1 - 0.6 * P.night)); x.lineWidth = Math.max(1, 2 * z);
    for (let i = Math.floor(Xa / 70); i < Xb / 70; i++) {
      const X = i * 70 + ((t * 40) % 70) + 30 * K.rnd(i, 61), Y = K.lerp(CHAN.y0 + 6, CHAN.y1 - 6, K.rnd(i, 62));
      const [px, py] = S(cam, X, Y), L = (14 + 20 * K.rnd(i, 63)) * z;
      x.globalAlpha = 0.5 + 0.5 * Math.sin(t * 2 + i); x.beginPath(); x.moveTo(px - L / 2, py); x.lineTo(px + L / 2, py); x.stroke(); x.globalAlpha = 1;
    }
    for (let i = Math.floor(Xa / 18); i < Xb / 18; i++) {
      for (const [Y, k] of [[CHAN.y0 - 2, 71], [CHAN.y1 + 4, 73]]) {
        if (K.rnd(i, k) < 0.4) continue;
        const X = i * 18 + 12 * K.rnd(i, k + 1), [px, py] = S(cam, X, Y), hgt = (8 + 16 * K.rnd(i, k + 2)) * z, sw = Math.sin(t * 1.6 + i) * 2 * z;
        x.strokeStyle = K.mix(K.shade('#6a8a3a', (K.rnd(i, k + 3) - 0.5) * 0.3), '#1a2020', P.night); x.lineWidth = Math.max(1, 2.4 * z);
        x.beginPath(); x.moveTo(px, py); x.quadraticCurveTo(px + sw, py - hgt * 0.6, px + sw * 2 + 3 * z, py - hgt); x.stroke();
      }
    }
  }
  const ao = x.createLinearGradient(0, yb - 4, 0, yb + 34 * z); ao.addColorStop(0, K.rgba('#2a1608', 0.35)); ao.addColorStop(1, K.rgba('#2a1608', 0));
  x.fillStyle = ao; x.fillRect(0, yb - 4, W, 38 * z + 4);
}
// a young date palm: a short ringed trunk, a crown of arching fronds, heavy clusters of dates under it
function youngPalm(x, cam, t, p, P) {
  const [px, py, z] = S(cam, p.X, p.Y), h = p.h * z;
  if (px < -450 || px > W + 450) return;
  const sway = Math.sin(t * 0.8 + p.ph) * 0.4 + Math.sin(t * 1.9 + p.ph) * 0.15;
  const trunk = K.mix('#86623e', '#22202e', P.night), trunkD = K.shade(trunk, -0.25), leaf = K.mix('#5a7a3a', '#141c26', P.night), leafD = K.shade(leaf, -0.22), leafL = K.shade(leaf, 0.12);
  const tx = px + 6 * z + sway * 3 * z, ty = py - h;
  // shadow on the ground
  x.save(); x.globalAlpha = 0.3; x.drawImage(K.glowSprite('#1a0e06'), px - 90 * z, py - 10 * z, 180 * z, 20 * z); x.restore();
  // the back fronds
  const frond = (k, n, back) => {
    const a = -Math.PI / 2 + (k / (n - 1) - 0.5) * 3.9 + sway * 0.06 * (k % 2 ? 1 : -1), L = (190 + 40 * ((k * 7) % 3)) * z * (back ? 0.9 : 1);
    const ex = tx + Math.cos(a) * L, ey = ty + Math.sin(a) * L * 0.5 + L * 0.42;
    x.fillStyle = back ? leafD : (k % 2 ? leaf : leafL);
    x.beginPath(); x.moveTo(tx, ty);
    x.quadraticCurveTo(tx + Math.cos(a) * L * 0.6, ty + Math.sin(a) * L * 0.55 - L * 0.2, ex, ey);
    x.quadraticCurveTo(tx + Math.cos(a) * L * 0.5, ty + Math.sin(a) * L * 0.5 + L * 0.0, tx, ty + 6 * z); x.fill();
    x.strokeStyle = K.rgba('#000000', 0.12); x.lineWidth = Math.max(1, 1.5 * z);
    x.beginPath(); x.moveTo(tx, ty); x.quadraticCurveTo(tx + Math.cos(a) * L * 0.6, ty + Math.sin(a) * L * 0.55 - L * 0.2, ex, ey); x.stroke();
  };
  for (let k = 0; k < 9; k++) frond(k, 9, true);
  // the trunk with its ring scars
  const g = x.createLinearGradient(px - 22 * z, 0, px + 22 * z, 0); g.addColorStop(0, trunkD); g.addColorStop(0.55, trunk); g.addColorStop(1, trunkD);
  x.fillStyle = g; x.beginPath(); x.moveTo(px - 22 * z, py); x.quadraticCurveTo(px - 16 * z, py - h * 0.5, tx - 15 * z, ty + 10 * z); x.lineTo(tx + 15 * z, ty + 10 * z); x.quadraticCurveTo(px + 18 * z, py - h * 0.5, px + 22 * z, py); x.closePath(); x.fill();
  x.strokeStyle = K.rgba('#2a1a0e', 0.35); x.lineWidth = Math.max(1, 2.5 * z);
  for (let k = 1; k < 10; k++) { const u = k / 10, cx = K.lerp(px, tx, u), cy = K.lerp(py, ty, u), hw = K.lerp(21, 15, u) * z; x.beginPath(); x.moveTo(cx - hw, cy); x.quadraticCurveTo(cx, cy - 7 * z, cx + hw, cy - 2 * z); x.stroke(); }
  // the date clusters (orange-red), hanging on their stalks
  const dc = ['#c8501e', '#e07a2a', '#a83a18', '#e8a83a', '#d4602a'];
  for (let k = 0; k < 3; k++) {
    const [cx0] = S(cam, CLUSTER(p, k)[0] + sway * 3, 0), cy0 = ty + 52 * z, sw2 = Math.sin(t * 1.2 + k + p.ph) * 2 * z;
    x.strokeStyle = '#b08440'; x.lineWidth = Math.max(1, 3 * z); x.beginPath(); x.moveTo(tx + (cx0 - tx) * 0.3, ty + 10 * z); x.quadraticCurveTo(cx0, cy0 - 30 * z, cx0 + sw2, cy0); x.stroke();
    for (let d = 0; d < 26; d++) {
      const u = K.rnd(d + k * 31 + p.ph * 100, 81), v = K.rnd(d + k * 31 + p.ph * 100, 82);
      const dy = v * 62 * z, dx = (u - 0.5) * (40 - 22 * v) * z;
      x.fillStyle = dc[(d + k) % 5]; x.beginPath(); x.ellipse(cx0 + sw2 + dx, cy0 + dy, 5.2 * z, 6.8 * z, 0, 0, K.TAU); x.fill();
    }
  }
  for (let k = 0; k < 9; k++) if (k % 2 === 0 || k === 4) frond(k, 9, false);
}
// the shelter of palm fronds on four poles: the back poles and the shade (before the actors), the front poles and
// the roof (after them)
function shelterBack(x, cam, P) {
  const [cx, , z] = S(cam, SHELTER.X, GY);
  if (cx < -500 || cx > W + 500) return;
  // the shade on the ground (under the roof; it slides with the sun)
  const off = (P.dir || 1) * (1 - P.heat) * 60;
  const [sx, sy] = S(cam, SHELTER.X - off, GY + 6);
  x.save(); x.globalAlpha = 0.34 + 0.12 * P.heat; x.fillStyle = '#3a2416';
  x.beginPath(); x.ellipse(sx, sy, (SHELTER.half + 20) * z, 34 * z, 0, 0, K.TAU); x.fill(); x.restore();
  // the reed mat
  const [m0, my] = S(cam, -170, GY + 4), [m1] = S(cam, 170, GY + 4);
  x.fillStyle = '#b89a62'; x.beginPath(); x.moveTo(m0, my - 10 * z); x.lineTo(m1, my - 10 * z); x.lineTo(m1 + 14 * z, my + 12 * z); x.lineTo(m0 - 14 * z, my + 12 * z); x.closePath(); x.fill();
  x.strokeStyle = K.rgba('#6a4a24', 0.35); x.lineWidth = Math.max(1, 1.5 * z);
  for (let k = 1; k < 5; k++) { const yy = my - 10 * z + k * 4.4 * z; x.beginPath(); x.moveTo(m0 - 3 * k * z, yy); x.lineTo(m1 + 3 * k * z, yy); x.stroke(); }
  // back poles
  for (const sg of [-1, 1]) {
    const [p0x, p0y] = S(cam, SHELTER.X + sg * (SHELTER.pole - 18), GY - 56), [, p1y] = S(cam, 0, SHELTER.roofY + 6);
    x.fillStyle = K.mix('#6a4a2e', '#1a1a24', P.night); x.fillRect(p0x - 6 * z, p1y, 12 * z, p0y - p1y);
  }
}
function shelterFront(x, cam, t, P) {
  const [cx, , z] = S(cam, SHELTER.X, GY);
  if (cx < -500 || cx > W + 500) return;
  const wood = K.mix('#7a5636', '#1a1a24', P.night), woodD = K.shade(wood, -0.25);
  const [, ry] = S(cam, 0, SHELTER.roofY);
  for (const sg of [-1, 1]) {
    const [p0x, p0y] = S(cam, SHELTER.X + sg * SHELTER.pole, GY + 14);
    const g = x.createLinearGradient(p0x - 8 * z, 0, p0x + 8 * z, 0); g.addColorStop(0, woodD); g.addColorStop(0.5, wood); g.addColorStop(1, woodD);
    x.fillStyle = g; x.fillRect(p0x - 8 * z, ry, 16 * z, p0y - ry);
    x.save(); x.globalAlpha = 0.35; x.drawImage(K.glowSprite('#1a0e06'), p0x - 26 * z, p0y - 6 * z, 52 * z, 12 * z); x.restore();
  }
  // the roof: a beam and thick layers of dry fronds with a hanging fringe that stirs in the wind
  const [r0] = S(cam, SHELTER.X - SHELTER.half, 0), [r1] = S(cam, SHELTER.X + SHELTER.half, 0);
  x.fillStyle = woodD; x.fillRect(r0 - 10 * z, ry - 4 * z, r1 - r0 + 20 * z, 12 * z);
  const fr = K.mix('#b8945a', '#2a2a34', P.night), frD = K.shade(fr, -0.25);
  x.fillStyle = frD; x.beginPath(); x.moveTo(r0 - 24 * z, ry); x.quadraticCurveTo((r0 + r1) / 2, ry - 46 * z, r1 + 24 * z, ry); x.closePath(); x.fill();
  for (let u = r0 - 24 * z; u < r1 + 24 * z; u += 6 * z) {
    const k = Math.round(u / z), L = (18 + 22 * K.rnd(k, 91)) * z, sw = Math.sin(t * 1.4 + k * 0.05) * 3 * z;
    x.strokeStyle = K.rnd(k, 92) < 0.5 ? fr : frD; x.lineWidth = Math.max(1.5, 3.2 * z);
    x.beginPath(); x.moveTo(u, ry - 10 * z * K.rnd(k, 93)); x.quadraticCurveTo(u + sw * 0.5, ry + L * 0.5, u + sw, ry + L); x.stroke();
  }
  x.fillStyle = K.rgba('#fff0c8', 0.18 * (1 - P.night)); x.beginPath(); x.moveTo(r0 - 20 * z, ry - 2 * z); x.quadraticCurveTo((r0 + r1) / 2, ry - 44 * z, r1 + 20 * z, ry - 2 * z); x.lineTo(r1 + 20 * z, ry - 8 * z); x.quadraticCurveTo((r0 + r1) / 2, ry - 50 * z, r0 - 20 * z, ry - 8 * z); x.closePath(); x.fill();
}
// the well: a round stone kerb, two posts, a beam and a turning pulley; the bucket rises with his pulls
function well(x, cam, t, P) {
  const [wx, wy, z] = S(cam, WELL.X, WELL.Y);
  if (wx < -250 * z || wx > W + 250 * z) return;
  const r = 70 * z, h = 70 * z;
  const pulling = t >= 21.3 && t < 22.6, bucketY = pulling ? 60 + 60 * Math.sin((t - 21.3) * K.TAU / 3.6 - Math.PI / 2) * 0 + 120 * K.prog(t, 21.3, 22.5) : t >= 22.6 && t < 25.4 ? -1 : 0;
  x.save(); x.globalAlpha = 0.4; x.drawImage(K.glowSprite('#000000'), wx - r * 1.3, wy - 10 * z, r * 2.6, 26 * z); x.restore();
  const wood = K.mix('#5a4a3a', '#1a1a24', P.night);
  x.fillStyle = wood; for (const s of [-1, 1]) x.fillRect(wx + s * r * 0.85 - 6 * z, wy - h - 190 * z, 12 * z, 190 * z);
  x.fillStyle = K.mix('#6e5038', '#1a1a24', P.night); x.fillRect(wx - r - 10 * z, wy - h - 196 * z, 2 * r + 20 * z, 12 * z);
  const wr = 16 * z, wyy = wy - h - 176 * z;
  x.fillStyle = '#4a3624'; x.beginPath(); x.arc(wx, wyy, wr, 0, K.TAU); x.fill();
  x.strokeStyle = '#8a6a4a'; x.lineWidth = Math.max(1, 2 * z); const ang = -(pulling ? (t - 21.3) * 4 : 0);
  for (let k = 0; k < 3; k++) { x.beginPath(); x.moveTo(wx + Math.cos(ang + k * 2.1) * wr, wyy + Math.sin(ang + k * 2.1) * wr); x.lineTo(wx - Math.cos(ang + k * 2.1) * wr, wyy - Math.sin(ang + k * 2.1) * wr); x.stroke(); }
  if (bucketY >= 0) {
    const by = wy - h + 10 * z - bucketY * z;
    x.strokeStyle = '#3a2a1a'; x.lineWidth = Math.max(1, 2 * z); x.beginPath(); x.moveTo(wx + wr * 0.6, wyy); x.lineTo(wx + wr * 0.6, by); x.stroke();
    if (by < wy - h + 2 * z) { x.fillStyle = '#6a4a2e'; x.beginPath(); x.moveTo(wx + wr * 0.6 - 14 * z, by); x.lineTo(wx + wr * 0.6 + 14 * z, by); x.lineTo(wx + wr * 0.6 + 11 * z, by + 22 * z); x.lineTo(wx + wr * 0.6 - 11 * z, by + 22 * z); x.closePath(); x.fill(); }
  }
  const g = x.createLinearGradient(wx - r, 0, wx + r, 0); g.addColorStop(0, '#b49a78'); g.addColorStop(0.4, '#dcc4a0'); g.addColorStop(1, '#9a8060');
  x.fillStyle = g; x.fillRect(wx - r, wy - h, 2 * r, h);
  x.strokeStyle = K.rgba('#5a4026', 0.3); x.lineWidth = Math.max(1, 1.4 * z); for (let k = 1; k < 3; k++) { x.beginPath(); x.moveTo(wx - r, wy - h * k / 3); x.lineTo(wx + r, wy - h * k / 3); x.stroke(); }
  x.fillStyle = '#e8d4b0'; x.beginPath(); x.ellipse(wx, wy - h, r, r * 0.2, 0, 0, K.TAU); x.fill();
  x.fillStyle = '#2a1e16'; x.beginPath(); x.ellipse(wx, wy - h, r * 0.78, r * 0.13, 0, 0, K.TAU); x.fill();
}
// the rope from the pulley to his hands while he pulls (drawn after him)
function wellRope(x, cam, t) {
  if (!(t >= 21.3 && t < 22.6) || !RHAND) return;
  const [wx, wy, z] = S(cam, WELL.X, WELL.Y), wr = 16 * z, wyy = wy - 70 * z - 176 * z;
  x.strokeStyle = '#3a2a1a'; x.lineWidth = Math.max(1, 2.2 * z); x.beginPath(); x.moveTo(wx - wr * 0.6, wyy); x.lineTo(RHAND[0], RHAND[1]); x.stroke();
}
let RHAND = null;

// ------------------------------------------------------------------ figures and what they hold
function inShade(a) { return Math.abs(a.X - SHELTER.X) < SHELTER.half - 30; }
function castShadow(ctx, sx, sy, s, P, a) {
  const L = P.shadowL;
  if (L <= 0.05 || inShade(a)) return;
  ctx.save(); ctx.globalAlpha = 0.2 * Math.min(1, L) * (a.alpha ?? 1);
  ctx.translate(sx, sy); ctx.transform(1, 0, P.dir * L * 0.9, 0.12, 0, 0);
  ctx.drawImage(K.glowSprite('#1a0e06'), -s * 0.16, -s * 1.0, s * 0.32, s * 1.0);
  ctx.restore();
}
function drawActor(ctx, cam, a, P) {
  const [sx, sy, z] = S(cam, a.X, a.Y), s = MH * z * (a.sc || 1), al = a.alpha ?? 1;
  if (sx < -s || sx > W + s || sy - s > H + 50 || sy < -50 || al <= 0.01) return;
  const sh = inShade(a) && P.heat > 0.3 ? 1 : 0;
  const light = { dir: P.dir, rim: P.rim, rimA: P.rimA * (1 - 0.55 * sh), key: '#fff1da', keyA: 0.14 * (1 - 0.6 * sh), amb: '#2a1c14', ambA: 0.2 * sh, tex: 0.12 };
  castShadow(ctx, sx, sy, s, P, a);
  K.figure(ctx, sx, sy, s, a.facing, a.pose, a.look, light, { shadowA: 0.42 * al, alpha: al });
  const Hh = a.pose._hands; if (!Hh) return;
  const pt = (h) => [sx + a.facing * h[0] * s, sy + h[1] * s];
  if (a.rope) RHAND = pt(Hh[1]);
  if (a.basket) { const p = pt(Hh[1]); basket(ctx, p[0], p[1] + 0.085 * s, s, true); }
  if (a.bucket != null && a.bucket !== false && a.bucket >= 0 && a.bucket !== undefined && typeof a.bucket === 'number') {
    const pn = pt(Hh[1]), pf = pt(Hh[0]); bucket(ctx, pn[0], pn[1] - 0.02 * s, s, a.bucket);
    cup(ctx, pf[0], pf[1] + 0.02 * s, 0.05 * s);
    if (a.bucket > 0.4) { ctx.strokeStyle = K.rgba('#cfe6ee', 0.85); ctx.lineWidth = Math.max(1.5, 0.008 * s); ctx.beginPath(); ctx.moveTo(pn[0] - a.facing * 0.04 * s, pn[1] - 0.03 * s); ctx.quadraticCurveTo(pf[0] + a.facing * 0.02 * s, pn[1] - 0.02 * s, pf[0], pf[1] - 0.025 * s); ctx.stroke(); }
  }
  if (a.cup === 'near') { const p = pt(Hh[1]); cup(ctx, p[0] + a.facing * 0.005 * s, p[1] + 0.02 * s, 0.05 * s); }
  if (a.loaf === 'whole') { const pn = pt(Hh[1]), pf = pt(Hh[0]); bread(ctx, (pn[0] + pf[0]) / 2, (pn[1] + pf[1]) / 2 - 0.04 * s, 0.075 * s, 'whole', a.facing); }
  if (a.bigP) { const p = pt(Hh[1]); bread(ctx, p[0] + a.facing * 0.03 * s, p[1] - 0.035 * s, 0.082 * s, 'big', a.facing); }
  if (a.smallP) { const p = pt(Hh[0]); bread(ctx, p[0] - a.facing * 0.01 * s, p[1] - 0.045 * s, 0.075 * s, 'small', a.facing); }
}

// ------------------------------------------------------------------ rendering one view of the grove at time t
function gradeLayer(col) {
  if (col === '#ffffff') return;
  MSKX.globalCompositeOperation = 'copy'; MSKX.drawImage(TL, 0, 0);
  TLX.globalCompositeOperation = 'multiply'; TLX.fillStyle = col; TLX.fillRect(0, 0, W, H);
  TLX.globalCompositeOperation = 'destination-in'; TLX.drawImage(MSK, 0, 0);
  TLX.globalCompositeOperation = 'source-over';
}
function renderShot(ctx, t, cam, pal) {
  const P = pal(t); CUR_T = t; RHAND = null;
  sky(ctx, t, P, cam);
  far(ctx, cam, t, P);
  const x = TLX;
  x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, W, H);
  ground(x, cam, t, P); backWall(x, cam, t, P);
  const items = [];
  for (const p of YPALMS) items.push({ prop: (c, cm) => youngPalm(c, cm, t, p, P), Y: p.Y });
  items.push({ prop: (c, cm) => shelterBack(c, cm, P), Y: GY - 60 });
  items.push({ prop: (c, cm) => well(c, cm, t, P), Y: WELL.Y });
  items.push({ prop: (c, cm) => bundle(c, cm, t), Y: BUNDLE.Y });
  // the baskets on the ground
  if (t < 10.28) items.push({ prop: (c, cm) => groundBasket(c, cm, -320, GY + 6, 0.4 + 0.6 * K.prog(t, 1, 10)), Y: GY + 6 });
  if (t >= 12.32 && t < 33.6) items.push({ prop: (c, cm) => groundBasket(c, cm, -112, GY + 2, 1), Y: GY + 2 });
  if (t >= 7.0 && t < 33.4) items.push({ prop: (c, cm) => groundBasket(c, cm, BBASKET.X, GY + 6, 0.3 + 0.7 * K.prog(t, 7, 15)), Y: GY + 6 });
  if (t >= 33.4) items.push({ prop: (c, cm) => bigBasket(c, cm, t), Y: t < 36.1 ? GY + 4 : GY + 1 });
  for (const f of [stateA, stateB]) { const a = f(t); if (a.on) items.push(a); }
  items.sort((p, q) => p.Y - q.Y);
  for (const a of items) { if (a.prop) a.prop(x, cam); else drawActor(x, cam, a, P); }
  wellRope(x, cam, t);
  shelterFront(x, cam, t, P);
  if (P.heat > 0.05) heatShimmer(x, cam, t, P);
  if (P.dust > 0.02) K.motes(x, t, { n: 40, y0: 300, y1: 1800, col: '#fff0d0', a: 0.35 * P.dust, r: [1.2, 3.2], rise: 6, seed: 29, sway: 60 });
  gradeLayer(K.mix('#ffffff', P.grade, 1));
  ctx.drawImage(TL, 0, 0);
  if (P.sunA > 0.05) K.glow(ctx, P.sunX * W, cam.hz - P.sunY * 0.6, 900, P.gold > 0.05 ? '#ffcf96' : '#fff4dc', (0.16 * P.gold + 0.1 * P.heat) * P.sunA, 'lighter', 0.8);
}
function groundBasket(ctx, cam, X, Y, full) {
  const [bx, by, z] = S(cam, X, Y), s = MH * z;
  if (bx < -200 || bx > W + 200) return;
  ctx.save(); ctx.drawImage(K.glowSprite('#1a0e06'), bx - 0.13 * s, by - 0.02 * s, 0.26 * s, 0.04 * s); ctx.restore();
  basket(ctx, bx, by - 0.085 * s * 0.62, s, false, full);
}
// the noon heat: a faint wavering band of light over the ground
function heatShimmer(x, cam, t, P) {
  const [, y0] = S(cam, 0, BASE + 10);
  x.save(); x.globalCompositeOperation = 'lighter'; x.globalAlpha = 0.06 * P.heat;
  for (let k = 0; k < 6; k++) {
    const yy = y0 + k * 22 * cam.z + 6 * Math.sin(t * 3 + k);
    const g = x.createLinearGradient(0, yy - 10, 0, yy + 10); g.addColorStop(0, 'rgba(255,240,210,0)'); g.addColorStop(0.5, 'rgba(255,240,210,1)'); g.addColorStop(1, 'rgba(255,240,210,0)');
    x.fillStyle = g; x.fillRect(0, yy - 10, W, 20);
  }
  x.restore();
}
function flock(ctx, t, t0, y0, dir = 1, n = 7, dur = 7) {
  if (t < t0 || t > t0 + dur) return;
  for (let i = 0; i < n; i++) {
    const u = (t - t0 - i * 0.1) / dur; if (u < 0) continue;
    const x = dir > 0 ? -80 + u * (W + 200) + K.rnd(i, 3) * 140 : W + 80 - u * (W + 200) - K.rnd(i, 3) * 140, y = y0 + K.rnd(i, 4) * 160 - u * 160;
    const fl = Math.sin(t * 13 + i * 1.7), s = 12 + K.rnd(i, 5) * 6;
    ctx.save(); ctx.strokeStyle = 'rgba(70,60,70,0.7)'; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x - s, y - fl * s * 0.6); ctx.quadraticCurveTo(x - s * 0.4, y - s * 0.3, x, y); ctx.quadraticCurveTo(x + s * 0.4, y - s * 0.3, x + s, y - fl * s * 0.6); ctx.stroke(); ctx.restore();
  }
}

// ------------------------------------------------------------------ setup
function paintWall() {
  const w = 1200, h = 200, [c, x] = K.mk(w, h), col = '#c9a57c', top = 30;
  x.fillStyle = col; x.fillRect(0, top, w, h - top);
  for (let i = 0; i < 700; i++) for (const ox of [0, -w, w]) K.dab(x, K.rnd(i, 401) * w + ox, top + K.rnd(i, 402) * (h - top), 20 + K.rnd(i, 403) * 50, 3 + K.rnd(i, 404) * 6, (K.rnd(i, 405) - 0.5) * 0.2, K.shade(col, (K.rnd(i, 406) - 0.5) * 0.16), 0.3, i, 3);
  // the rounded coping
  x.fillStyle = K.shade(col, 0.06); x.beginPath(); x.moveTo(0, top + 6);
  for (let u = 0; u <= w; u += 4) x.lineTo(u, top - 4 - 6 * Math.abs(Math.sin((u / w) * Math.PI * 16)));
  x.lineTo(w, top + 6); x.closePath(); x.fill();
  x.fillStyle = K.rgba('#2a1a10', 0.2); x.fillRect(0, top + 6, w, 6);
  const gg = x.createLinearGradient(0, h - 50, 0, h); gg.addColorStop(0, K.rgba('#3a2414', 0)); gg.addColorStop(1, K.rgba('#3a2414', 0.3));
  x.fillStyle = gg; x.fillRect(0, h - 50, w, 50);
  // a few cracks and patches of bare brick
  x.strokeStyle = K.rgba('#3a2414', 0.35); x.lineWidth = 1.4;
  for (let q = 0; q < 6; q++) { let cx = K.rr(q, 411, 20, w - 20), cy = top + 14; x.beginPath(); x.moveTo(cx, cy); for (let st = 0; st < 5; st++) { cx += K.rr(q * 7 + st, 412, -8, 8); cy += K.rr(q * 7 + st, 413, 8, 20); x.lineTo(cx, cy); } x.stroke(); }
  return c;
}
function setup(k, d) {
  K = k; D = d;
  for (const e of D.sfx || []) {
    if (e.type !== 'steps' || !e.who) continue;
    (WALKS[e.who] = WALKS[e.who] || []).push({ a: e.start, b: e.end, x0: e.x0, dir: e.dir, V: (STEP * MH) / e.period, at: e.start });
  }
  for (const w of Object.values(WALKS)) w.sort((p, q) => p.at - q.at);
  [TL, TLX] = K.mk(W, H); [MSK, MSKX] = K.mk(W, H); [LO, LOX] = K.mk(W / 2, H / 2); [BUF, BUFX] = K.mk(W, H);
  A.wall = paintWall();
  for (const [lit, sh] of [['#fffaf2', '#c3cddd'], ['#ffdcb0', '#c08a96'], ['#334070', '#151c3c']]) {
    const [c, x] = K.mk(2400, 820);
    for (let i = 0; i < 13; i++) {
      const cx = K.rnd(i, 611) * 2400, cy = 140 + Math.pow(K.rnd(i, 612), 0.8) * 600, L = 260 + K.rnd(i, 613) * 520, T = 26 + K.rnd(i, 614) * 40 * (cy / 820 + 0.4);
      for (let k = 0; k < 60; k++) {
        const u = K.rnd(i * 97 + k, 605) - 0.5, v = K.rnd(i * 97 + k, 606), dx = u * L, bump = Math.cos(u * Math.PI) * T;
        const yy = cy - v * bump, col = K.mix(sh, lit, Math.pow(v, 0.7));
        for (const ox of [0, 2400, -2400]) K.dab(x, cx + dx + ox, yy, 50 + K.rnd(i * 97 + k, 607) * 140 * Math.cos(u * 2.6), 6 + 14 * K.rnd(i * 97 + k, 608), (K.rnd(i * 97 + k, 609) - 0.5) * 0.06, col, 0.35, i * 1000 + k, 4);
      }
    }
    CLOUD.push(c);
  }
  for (let j = 0; j < 80; j++) FARP.push({ X: -4000 + j * 110 + K.rr(j, 9, -40, 40), h: K.rr(j, 10, 90, 170), i: j });
  for (let j = 0, X = -3200; X < 2600; j++) { BACKP.push({ X, h: K.rr(j, 21, 480, 640), ph: K.rr(j, 22, 0, 6) }); X += K.rr(j, 23, 180, 340); }
}

// ------------------------------------------------------------------ shots
const SH = {
  cover: (t) => look(25 + 5 * t, GY, 2.05 + 0.03 * t, 1690),
  hook: (t) => look(kk(t, [[1.0, 165], [7.8, 195]]), GY, kk(t, [[1.0, 0.98], [7.8, 1.05]]), 1580),
  lapse: (t) => look(kk(t, [[7.2, 190], [11.6, 150]]), GY, kk(t, [[7.2, 1.04], [11.6, 1.1]]), 1560),
  shade: (t) => look(kk(t, [[11.2, -90], [13.2, -30]]), GY - 0.32 * MH, kk(t, [[11.2, 1.55], [13.2, 1.68]]), 1350),
  sun: (t) => look(kk(t, [[13.2, 640], [14.6, 648]]), GY - 0.4 * MH, kk(t, [[13.2, 1.85], [14.6, 1.98]]), 1290),
  call: (t) => look(kk(t, [[14.6, 285], [16.8, 230]]), GY, kk(t, [[14.6, 1.1], [16.8, 1.16]]), 1540),
  give: (t) => look(kk(t, [[16.8, 0], [19.6, -12]]), GY - 0.32 * MH, kk(t, [[16.8, 1.6], [19.6, 1.7]]), 1350),
  well: (t) => look(kk(t, [[19.6, 60], [21.3, 170], [25.4, 175]]), GY - 0.32 * MH, kk(t, [[19.6, 1.45], [25.4, 1.6]]), 1360),
  meal: (t) => look(kk(t, [[25.0, 20], [27.2, 22]]), GY - 0.22 * MH, kk(t, [[25.0, 1.85], [27.2, 1.95]]), 1430),
  bread: (t) => look(kk(t, [[27.2, 14], [29.6, 26]]), GY - 0.32 * MH, kk(t, [[27.2, 3.0], [29.6, 3.2]]), 1150),
  meal2: (t) => look(kk(t, [[29.6, 20], [33.4, 25]]), GY - 0.22 * MH, kk(t, [[29.6, 1.75], [33.4, 1.65]]), 1430),
  lift: (t) => look(kk(t, [[33.0, 530], [37.4, 540], [39.8, 420]]), GY - 0.3 * MH, kk(t, [[33.0, 1.55], [37.4, 1.6], [39.8, 1.4]]), 1360),
  home: (t) => { const a = walkState('A', K.clamp(t, 37.4, 50)); return look(kk(t, [[39.0, 340], [46.0, a.X + 40], [58.6, -1500]]) , kk(t, [[39.0, GY - 0.3 * MH], [46.0, GY - 0.5 * MH], [58.6, GY - 1.2 * MH]]), kk(t, [[39.0, 1.25], [45.0, 0.95], [58.6, 0.72]]), kk(t, [[39.0, 1360], [58.6, 1270]])); },
};
const shot = (k, pal) => (ctx, t) => renderShot(ctx, t, SH[k](t), PALS[pal]);
const SHOTS = [
  [0, (ctx, t) => renderShot(ctx, 27.75 + 0.1 * t, SH.cover(t), PALS.noon), 0],
  [1.0, shot('hook', 'morning'), 0.8],
  [7.6, shot('lapse', 'lapse'), 0.9],
  [11.4, shot('shade', 'noon'), 0.6],
  [13.2, shot('sun', 'noon'), 0],
  [14.6, shot('call', 'noon'), 0],
  [16.8, shot('give', 'noon'), 0],
  [19.6, shot('well', 'noon'), 0],
  [25.4, shot('meal', 'noon'), 0.6],
  [27.2, shot('bread', 'noon'), 0],
  [29.6, shot('meal2', 'noon'), 0],
  [33.4, shot('lift', 'after'), 0.8],
  [39.4, (ctx, t) => { renderShot(ctx, t, SH.home(t), PALS.home); flock(ctx, t, 42.0, 420, -1, 8, 8); flock(ctx, t, 50.5, 360, 1, 6, 8); }, 0.8],
];
function draw(ctx, t) {
  let i = SHOTS.length - 1;
  while (i > 0 && t < SHOTS[i][0]) i--;
  const nb = SHOTS[i + 1], pb = SHOTS[i];
  if (nb && nb[2] > 0 && t > nb[0] - nb[2] / 2) blend(ctx, t, pb[1], nb[1], K.prog(t, nb[0] - nb[2] / 2, nb[0] + nb[2] / 2));
  else if (i > 0 && pb[2] > 0 && t < pb[0] + pb[2] / 2) blend(ctx, t, SHOTS[i - 1][1], pb[1], K.prog(t, pb[0] - pb[2] / 2, pb[0] + pb[2] / 2));
  else pb[1](ctx, t);
}
function blend(ctx, t, Af, Bf, u) {
  Af(ctx, t);
  BUFX.setTransform(1, 0, 0, 1, 0, 0); BUFX.globalAlpha = 1; BUFX.globalCompositeOperation = 'source-over'; BUFX.filter = 'none';
  BUFX.fillStyle = '#000'; BUFX.fillRect(0, 0, W, H);
  Bf(BUFX, t);
  ctx.save(); ctx.globalAlpha = K.ease.inOutSine(u); ctx.drawImage(BUF, 0, 0); ctx.restore();
}

// ------------------------------------------------------------------ captions: the Prophet's words, top centre, attached to
// no figure; the three parts build up one under the other (the negation is never read alone for long)
const STACK = { c1: [W / 2, 400], c2: [W / 2, 522], c3: [W / 2, 644] };
function labelAt(key) { return STACK[key] || null; }

export default {
  style: 'story_grove', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 220, bottom: 880 }, hookBias: 0.1,
  endRegion: { top: 240, bottom: 1180 }, endBias: 0.25,
  scrim: 0.36, vignette: 0.5, grain: 0.045,
};
