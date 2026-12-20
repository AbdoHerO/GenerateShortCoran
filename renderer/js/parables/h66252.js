// h66252 «ألا أخبركم بأفضل من درجة الصيام والصلاة والصدقة؟» قالوا: بلى، قال: «صلاح ذات البين، فإن فساد ذات البين هي الحالقة»
// (Abu ad-Darda'; Abu Dawud 4919, at-Tirmidhi 2509) : STORY EPISODE for a SAYING (everyday situations, no named people,
// no claimed historical event). Built only from the hadith and its HadeethEnc explanation: «الإصلاح بين المتخاصمين حيث
// تورث الخصومة الفرقة والوحشة والتباغض والتدابر بين الناس» (discord breeds estrangement and turning away from one another)
// and the benefit «نال درجة فوق ما يناله الصائم القائم المشتغل بخاصة نفسه» (a rank above the one who fasts and stands in
// prayer, busy with his own worship). One small town, from a morning to a dusk:
//   0 cover   golden afternoon in the lane: a man (ivory robe, saffron cloak) stands behind two men and joins their hands
//   1 hook + narrator line: morning; the man in teal steps out of his door, the man in brick red comes up the lane; they
//            stop face to face; the greeting hand is raised and left unanswered; the other turns his back and goes into
//            his house; the first lowers his hand and goes back in (التدابر, the turned backs: no word, no shouting)
//   2 «ألا أخبركم بأفضل من درجة» the town in the morning, people passing
//   3 «الصيام» sunset: the man in ivory, fasting, sits by a low wall before a few dates and a cup of water; the sun sinks
//            behind the town; he takes a date
//   4 «والصلاة» night, on his roof: he stands in prayer (takbir, standing, bowing); the town's windows glow
//   5 «والصدقة؟» day: he puts coins into the open hand of a poor man sitting by a wall (close on the hands)
//   6 «قالوا: بلى،» four men of the town in the lane, two facing two, turned towards each other and nodding to one
//            another (agreeing among themselves): no common addressee, nobody faces the frame edge or the camera
//   7 golden afternoon: the two men stand at their doors with their backs to each other, arms crossed; the man in ivory
//            walks up the lane, sees them, looks from one to the other
//   8 «صلاح ذات البين،» he touches the first man's shoulder, takes his hand and walks him to the other; he touches the
//            other's shoulder, takes both their hands and brings them together; they shake hands, a hand on the shoulder,
//            a hand on the chest; the man in brick red brings a tray of bread and dates
//   9 they sit and eat together on a mat before his door («فإن فساد ذات البين هي الحالقة» over the meal; the «shaver» is
//            never shown: no razor, no hair)
//  10 dusk: the camera rises over the lane; lamps in the windows; the hadith pages, the source, the brand.
// The Prophet ﷺ is never shown and no figure stands for him: his words are captions at the top centre attached to no one.
// Faceless adult men only; no women, no children. Nothing for Allah. No violence. No text here: every string comes from
// render_data.
const MH = 360, GY = 300, BASE = 236, PS = 2, W = 1080, H = 1920;
const DOORLANE = { Y: BASE + 12, sc: 0.93 }, BACK = { Y: BASE + 14, sc: 0.74 };
const STEP = 0.31;
let K, D, TL, TLX, MSK, MSKX, LO, LOX, BUF, BUFX, CUR_T = 0;
const WALKS = {}, SPR = [], WINS = [], ANCH = {};
let MID = [], FARP = [], CLOUD = [];

// ------------------------------------------------------------------ characters (distinct, consistent looks)
const LOOK = {
  // the first man: teal robe, cream head-cloth, black beard
  A: { skin: '#c49470', beard: '#1f1814', robe: '#2f6a6a', wrap: '#f1e8d4', wrapStyle: 'ghutra', trousers: '#2a3a3a' },
  // the second man: brick-red robe, dark brown cloak, white turban, grey-brown beard
  B: { skin: '#b88a66', beard: '#7a6a5a', robe: '#9a3e2e', robe2: '#4a3424', cloak: true, wrap: '#fbf6ea', wrapStyle: 'turban', trousers: '#4a3028' },
  // the man who makes peace between them: ivory robe, saffron cloak, white turban, dark beard
  C: { skin: '#c09272', beard: '#2c2018', robe: '#ece2cc', robe2: '#c8913a', cloak: true, wrap: '#ffffff', wrapStyle: 'turban', trousers: '#6b5a48' },
  // the poor man: a worn brown robe, a cap, a greying beard
  N: { skin: '#b08460', beard: '#a39c90', robe: '#7a6a52', wrap: '#d8ccb0', wrapStyle: 'cap', trousers: '#5a4c3c' },
};
const GROUP = [
  { skin: '#c09272', beard: '#3a2c22', robe: '#a8937a', wrap: '#e8e0d0', wrapStyle: 'turban', trousers: '#5a4a3c' },
  { skin: '#b4865f', beard: '#2a2018', robe: '#5a6a80', robe2: '#c9bca0', cloak: true, wrap: '#efe8da', wrapStyle: 'cap', trousers: '#3a4250' },
  { skin: '#bd9070', beard: '#8a8378', robe: '#d8ccb4', wrap: '#fbf8f0', wrapStyle: 'ghutra', trousers: '#6a5a48' },
  { skin: '#b88a66', beard: '#1e1612', robe: '#6e7a52', wrap: '#e4dccb', wrapStyle: 'turban', trousers: '#44483a' },
];
const PASS_LOOKS = [
  { skin: '#c09272', beard: '#3a2c22', robe: '#a8937a', wrap: '#e8e0d0', wrapStyle: 'turban', trousers: '#5a4a3c' },
  { skin: '#b88a66', beard: '#2c241e', robe: '#7f8b78', wrap: '#ddd6c6', wrapStyle: 'cap', trousers: '#4a4a40' },
  { skin: '#b4865f', beard: '#2a2018', robe: '#8a7a90', wrap: '#e4dccb', wrapStyle: 'cap', trousers: '#4c4450' },
  { skin: '#bf9070', beard: '#3c3026', robe: '#9c8062', wrap: '#e9e2d2', wrapStyle: 'turban', trousers: '#54463a', bundle: '#6e5a44' },
];
const PASSERS = [
  { x0: 300, t0: 8.0, v: 80, dir: 1, look: 0, lane: 'back' }, { x0: 1700, t0: 8.0, v: 86, dir: -1, look: 1, lane: 'back' },
  { x0: 520, t0: 8.0, v: 120, dir: 1, look: 3, lane: 'front' }, { x0: 1900, t0: 8.0, v: 96, dir: -1, look: 2, lane: 'back' },
  { x0: 1280, t0: 8.0, v: 70, dir: 1, look: 2, lane: 'back' },
];
const STREET_ON = (t) => t >= 8.0 && t < 13.8;

// ------------------------------------------------------------------ the town (world X; facades stand on BASE)
const FACS = [
  { x0: -1560, w: 420, h: 520, col: '#d2b18a', par: 'crenel', seed: 60, wins: [[110, -400, 'arch'], [310, -400, 'arch']], door: { x: 160, w: 96, h: 184, k: 'wood', col: '#6d4a30' } },
  { x0: -1140, w: 460, h: 236, col: '#cba882', par: 'round', seed: 61, kind: 'wall' },
  { x0: -680, w: 280, h: 470, col: '#d9bc98', par: 'flat', seed: 62, wins: [[140, -330, 'square']], door: { x: 92, w: 96, h: 184, k: 'wood', col: '#7a5236' } },
  { x0: -400, w: 440, h: 500, col: '#dcc09a', par: 'round', seed: 63, kind: 'homeA', wins: [[86, -350, 'arch', 0, 0, '#3f6a6a'], [334, -350, 'arch', 0, 0, '#3f6a6a']], door: { x: 170, w: 104, h: 210, k: 'anim', col: '#3f6a6a' } },
  { x0: 40, w: 400, h: 236, col: '#c9a57e', par: 'round', seed: 64, kind: 'wall' },
  { x0: 440, w: 420, h: 560, col: '#d4b088', par: 'crenel', seed: 65, kind: 'homeB', wins: [[110, -430, 'lattice', 150, 120], [320, -300, 'arch', 0, 0, '#7a3a2a']], door: { x: 150, w: 110, h: 230, k: 'anim', col: '#7a3a2a' } },
  { x0: 860, w: 360, h: 470, col: '#cfa77c', par: 'flat', seed: 66, wins: [[100, -340, 'arch'], [260, -340, 'arch']], door: { x: 140, w: 96, h: 184, k: 'wood', col: '#865c3a' } },
  { x0: 1220, w: 200, h: 236, col: '#caa47e', par: 'flat', seed: 67, kind: 'wall' },
  { x0: 1420, w: 400, h: 500, col: '#d9bc98', par: 'round', seed: 68, kind: 'homeC', wins: [[90, -350, 'arch', 0, 0, '#4f6f5a'], [310, -350, 'arch', 0, 0, '#4f6f5a']], door: { x: 150, w: 100, h: 200, k: 'wood', col: '#4f6f5a' }, niche: [320, -110] },
  { x0: 1820, w: 520, h: 236, col: '#cba882', par: 'round', seed: 69, kind: 'wall' },
  { x0: 2340, w: 420, h: 540, col: '#cfae86', par: 'crenel', seed: 70, wins: [[210, -420, 'lattice', 160, 120]], door: { x: 90, w: 96, h: 184, k: 'wood', col: '#6d4a30' } },
  { x0: 2760, w: 420, h: 500, col: '#d2b18a', par: 'flat', seed: 71, wins: [[110, -380, 'arch'], [310, -380, 'arch']], door: { x: 250, w: 96, h: 184, k: 'wood', col: '#7a5236' } },
];
const HOME_A = FACS[3], HOME_B = FACS[5];
const ADOOR = { x: HOME_A.x0 + HOME_A.door.x, w: HOME_A.door.w, h: HOME_A.door.h, col: HOME_A.door.col };
const BDOOR = { x: HOME_B.x0 + HOME_B.door.x, w: HOME_B.door.w, h: HOME_B.door.h, col: HOME_B.door.col };
const ADX = ADOOR.x + ADOOR.w / 2, BDX = BDOOR.x + BDOOR.w / 2;      // -178, 645
const PALMS = [[-1040, 520, 0], [-820, 460, 1.7], [160, 540, 2.3], [330, 470, 3.1], [1300, 500, 0.9], [1950, 560, 1.2], [2210, 480, 2.6]];

// ------------------------------------------------------------------ time of day
const TOD = {
  morning: { top: '#5d84b6', mid: '#9cbad2', low: '#efd6b0', hor: '#f6c690', far: '#9aa2b6', mid1: '#b49a82', hazeC: '#f2d2aa', hazeA: 0.4, ground: '#d6b48c', groundD: '#9c7a5a',
    grade: '#ffeed8', sunX: 0.13, sunY: 250, sunA: 1, star: 0, moon: 0, win: 0, dir: -1, rim: '#ffd8a0', rimA: 0.6, gold: 0.35, night: 0, shadowL: 1.2, dust: 0.25 },
  morning2: { top: '#5a83b8', mid: '#9dbcd4', low: '#e9dcc0', hor: '#f3d0a0', far: '#9ea7ba', mid1: '#b59d86', hazeC: '#f0d6b4', hazeA: 0.34, ground: '#d8b88f', groundD: '#9e7d5c',
    grade: '#fff2e0', sunX: 0.1, sunY: 420, sunA: 1, star: 0, moon: 0, win: 0, dir: -1, rim: '#ffdcaa', rimA: 0.55, gold: 0.2, night: 0, shadowL: 0.9, dust: 0.2 },
  after2: { top: '#5a7bac', mid: '#a7b4c2', low: '#f0cc98', hor: '#f4b978', far: '#a3949e', mid1: '#ad8f75', hazeC: '#f2c288', hazeA: 0.55, ground: '#d2a97c', groundD: '#977150',
    grade: '#ffd9ac', sunX: 0.86, sunY: 330, sunA: 1, star: 0, moon: 0, win: 0, dir: 1, rim: '#ffc080', rimA: 0.7, gold: 0.65, night: 0, shadowL: 1.3, dust: 0.6 },
  golden: { top: '#4f6aa0', mid: '#a49cb0', low: '#f4bf88', hor: '#ffb070', far: '#9a8496', mid1: '#a4826e', hazeC: '#f6b47c', hazeA: 0.58, ground: '#d4a478', groundD: '#906a4c',
    grade: '#ffcc9c', sunX: 0.86, sunY: 190, sunA: 1, star: 0, moon: 0, win: 0.05, dir: 1, rim: '#ffb46e', rimA: 0.8, gold: 0.9, night: 0, shadowL: 1.6, dust: 0.5 },
  sunset: { top: '#33457c', mid: '#86699a', low: '#ee9c78', hor: '#ffc583', far: '#7a6688', mid1: '#8c6a6e', hazeC: '#f6ad7c', hazeA: 0.5, ground: '#d2a47c', groundD: '#8e6650',
    grade: '#f0b088', sunX: 0.16, sunY: 120, sunA: 1, star: 0, moon: 0, win: 0.2, dir: -1, rim: '#ffae6a', rimA: 0.8, gold: 1, night: 0, shadowL: 1.8, dust: 0.3 },
  dusk: { top: '#1c2450', mid: '#46467a', low: '#b4728a', hor: '#df9a80', far: '#4a4570', mid1: '#4e4466', hazeC: '#b07a8c', hazeA: 0.4, ground: '#c49c80', groundD: '#7a5a4c',
    grade: '#8e86b2', sunX: 0.84, sunY: -60, sunA: 0, star: 0.3, moon: 0, win: 0.7, dir: 1, rim: '#ff9e70', rimA: 0.4, gold: 0.6, night: 0.5, shadowL: 0.4, dust: 0 },
  night: { top: '#050a20', mid: '#0d1740', low: '#1b285c', hor: '#2c3a72', far: '#1a2250', mid1: '#151c40', hazeC: '#26346a', hazeA: 0.35, ground: '#c49c80', groundD: '#7a5a4c',
    grade: '#3e4c8c', sunX: 0.5, sunY: -200, sunA: 0, star: 1, moon: 1, win: 0.75, dir: 1, rim: '#9fb0ff', rimA: 0.35, gold: 0, night: 1, shadowL: 0, dust: 0 },
};
TOD.sunsetR = { ...TOD.sunset, sunX: 0.86, sunY: 70, dir: 1 };
// one palette per shot (a cross-dissolve between two shots keeps each shot's own light)
const PALS = {
  morning: () => TOD.morning,
  town: (t) => K.palAt(t, [[8.8, TOD.morning], [13.2, TOD.morning2]]),
  fast: (t) => { const P = { ...TOD.sunset }; P.sunY = K.lerp(560, -40, Math.pow(K.prog(t, 12.8, 16.2), 1.4)); P.win = 0.2 + 0.3 * K.prog(t, 15, 16.8); return P; },
  give: () => TOD.morning2,
  after: (t) => K.palAt(t, [[27.6, TOD.after2], [43.0, TOD.after2], [49.0, TOD.golden]]),
  wide: (t) => K.palAt(t, [[49.0, TOD.golden], [55.0, TOD.sunsetR], [61.0, TOD.dusk], [67.0, TOD.dusk]]),
};
const SHOT_PAL = { cover: 'after', hook: 'morning', town: 'town', fast: 'fast', give: 'give', giveClose: 'give', group: 'morning',
  lane: 'after', toA: 'after', walk: 'after', hands: 'after', after: 'after', meal: 'after', wide: 'wide' };

// ------------------------------------------------------------------ helpers
const look = (X, Y, z, sy, sx = 540, extra = {}) => ({ x: X, y: Y, z, hy: sy, cx: sx, ...extra });
const kk = (t, kf) => K.keys(t, kf, K.ease.inOutSine);
const io = (t, a, b) => K.ease.inOutSine(K.prog(t, a, b));
const pulse = (t, a, b, c, d) => io(t, a, b) * (1 - io(t, c, d));
const mixP = (p, q, u) => [K.lerp(p[0], q[0], u), K.lerp(p[1], q[1], u)];
const breathe = (t, ph = 0) => 0.004 * Math.sin(t * 1.9 + ph);
const REST = [[-0.02, -0.5], [0.02, -0.49]];
const CROSS = [[0.1, -0.665], [0.095, -0.615]];        // arms crossed over the chest
const CHEST = [0.065, -0.66];
const HOLD = [0.15, -0.53];                               // a hand held out (to take another's hand)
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
// a short step on the spot (dist in body heights): the feet move, the body slides by `dx`
const stepPose = (u, lean = 0.03) => K.walkPose(u * 0.31, { lean, stride: 0.5 });

// ------------------------------------------------------------------ meeting points of the hands (world)
const AX = -66, BX = 560, CY = GY + 4;                   // the two men at their doors; the peacemaker's lane
const JX = 414, JY = GY - 8 - 0.53 * MH;                 // where the two hands meet
// the two men at their doors in the afternoon; the peacemaker's path
const C_END1 = 227.05, C_END2 = 37.75, C_END3 = 428.35;
const A_STEP = [322.6, 360], B_STEP = [560, 470];

// ------------------------------------------------------------------ actors
// A: the man in teal
function stateA(t) {
  const a = { who: 'A', X: AX, Y: GY - 8, sc: 1, facing: -1, look: LOOK.A, on: false };
  let lean = 0.01, head = breathe(t), hands = [REST[0], REST[1].slice()];
  if (t >= 1.0 && t < 8.8) {
    a.on = true; a.Y = GY; a.facing = 1;
    if (t < 2.1) {
      const out = io(t, 1.5, 2.1);
      a.X = K.lerp(ADX, -120, out); a.Y = K.lerp(DOORLANE.Y, GY, out); a.sc = K.lerp(DOORLANE.sc, 1, out); a.dim = 1 - out; a.alpha = K.sstep(1.4, 1.75, t);
      return { ...a, pose: K.walkPose(Math.max(0, t - 1.5) * 0.9, { lean: 0.05 }) };
    }
    const ws = walkState('A', t); a.X = ws.X;
    if (t < 6.3) {
      if (ws.walking) return { ...a, pose: K.walkPose(ws.walking.dist, { lean: 0.05 }) };
      // he raises his hand to greet; it stays in the air, unanswered, and drops
      const up = io(t, 3.95, 4.35) * (1 - io(t, 5.35, 5.9));
      hands[1] = mixP(REST[1], [0.13, -0.97], up);
      head += 0.03 * up + 0.12 * io(t, 5.6, 6.2); lean += 0.02 * io(t, 5.6, 6.2);
    } else {
      a.facing = turn(t, 6.3, 1, -1, 0.3);
      if (ws.walking) return { ...a, pose: K.walkPose(ws.walking.dist, { lean: 0.07 }) };
      if (t >= 8.0) {
        const inn = io(t, 8.0, 8.5);
        a.X = K.lerp(ws.X, ADX, inn); a.Y = K.lerp(GY, DOORLANE.Y, inn); a.sc = K.lerp(1, DOORLANE.sc, inn); a.dim = inn; a.alpha = 1 - K.sstep(8.15, 8.5, t);
        return { ...a, pose: K.walkPose(1 + (t - 8.0) * 0.8, { lean: 0.05 }) };
      }
      head += 0.12;
    }
    a.pose = stand(lean, hands, head); return a;
  }
  if (t >= 27.0 && t < 46.6) {
    a.on = true;
    if (t < 35.2) {
      // at his door, his back turned to the other's house, arms crossed, head down
      hands = [CROSS[0], CROSS[1]]; head += 0.17 + 0.02 * Math.sin(t * 0.7);
      head -= 0.07 * pulse(t, 29.3, 29.8, 30.4, 30.9);                 // he glances up as the man passes
      lean += 0.01 * Math.sin(t * 0.5);
      if (t > 34.8) head -= 0.06 * io(t, 34.8, 35.1);
    } else if (t < 37.0) {
      // touched on the shoulder: he turns round; the hands open; he takes the offered hand
      a.facing = turn(t, 35.2, -1, 1, 0.35);
      const unc = io(t, 35.6, 36.0);
      hands = [mixP(CROSS[0], REST[0], unc), mixP(CROSS[1], REST[1], unc)];
      hands[1] = mixP(hands[1], HOLD, io(t, 36.1, 36.5));
      head += K.lerp(0.14, 0.03, io(t, 35.3, 35.9));
    } else if (t < 39.0) {
      // he walks with him, hand in hand
      const ws = walkState('A', t); a.X = ws.X; a.facing = 1;
      const p = ws.walking ? K.walkPose(ws.walking.dist, { lean: 0.03, swing: 0.2 }) : stand(0.01, [REST[0], HOLD], 0.04);
      p.hands = [p.hands[0], HOLD]; return { ...a, pose: p };
    } else {
      a.facing = 1; a.X = A_STEP[0];
      const rel = io(t, 39.0, 39.4) * (1 - io(t, 40.45, 40.85));
      hands[1] = mixP(HOLD, REST[1], rel);
      head += 0.06 * io(t, 39.0, 39.6) * (1 - io(t, 39.9, 40.3)) - 0.03 * io(t, 39.9, 40.3);
      if (t >= 41.2) {
        // a step towards him; the hands meet; they shake
        const u = io(t, 41.2, 42.0);
        a.X = K.lerp(A_STEP[0], A_STEP[1], u);
        if (t < 42.0) { const p = stepPose(u); p.hands = [REST[0], toLocal(a, JX, JY)]; return { ...a, pose: p }; }
        const sh = pulse(t, 42.0, 42.15, 42.85, 43.0) * Math.sin((t - 42.0) * Math.PI * 2 * 2.4) * 0.025;
        const jl = toLocal(a, JX, JY);
        hands[1] = [jl[0], jl[1] + sh];
        const emb = pulse(t, 43.0, 43.35, 43.75, 44.05), ch = io(t, 43.8, 44.2) * (1 - io(t, 45.6, 46.0));
        hands[0] = mixP(REST[0], toLocal(a, B_STEP[1] - 0.02 * MH, GY - 8 - 0.79 * MH), emb);
        if (t > 43.6) hands[1] = mixP(hands[1], CHEST, io(t, 43.6, 44.0));
        hands[1] = mixP(hands[1], REST[1], io(t, 45.6, 46.0) * (1 - ch * 0));
        lean += 0.04 * emb; head += 0.03 + 0.05 * emb + 0.06 * pulse(t, 44.3, 44.5, 44.6, 44.8);
      }
    }
    a.pose = stand(lean, hands, head); return a;
  }
  if (t >= 46.6) { a.on = true; return eater(a, t, 400, GY, 1, 0.0); }
  a.pose = stand(lean, hands, head); return a;
}
// B: the man in brick red
function stateB(t) {
  const a = { who: 'B', X: BX, Y: GY - 8, sc: 1, facing: 1, look: LOOK.B, on: false };
  let lean = 0.01, head = breathe(t, 1.3), hands = [REST[0], REST[1].slice()];
  if (t >= 1.0 && t < 8.8) {
    a.on = true; a.Y = GY; a.facing = -1;
    const ws = walkState('B', t); a.X = ws.X;
    if (t < 5.2) {
      if (ws.walking) return { ...a, pose: K.walkPose(ws.walking.dist, { lean: 0.05 }) };
      // he sees him; he crosses his arms, turns his face, then his back
      const cr = io(t, 4.3, 4.7);
      hands = [mixP(REST[0], CROSS[0], cr), mixP(REST[1], CROSS[1], cr)];
      head += -0.05 * io(t, 4.25, 4.55);
      a.facing = turn(t, 4.75, -1, 1, 0.35);
    } else {
      a.facing = 1;
      if (ws.walking) { const p = K.walkPose(ws.walking.dist, { lean: 0.06 }); return { ...a, pose: p }; }
      if (t >= 6.84) {
        const inn = io(t, 6.84, 7.3);
        a.Y = K.lerp(GY, DOORLANE.Y, inn); a.sc = K.lerp(1, DOORLANE.sc, inn); a.dim = inn; a.alpha = 1 - K.sstep(6.95, 7.3, t);
        return { ...a, pose: K.walkPose(1 + (t - 6.84) * 0.8, { lean: 0.05 }) };
      }
    }
    a.pose = stand(lean, hands, head); return a;
  }
  if (t >= 27.0 && t < 46.6) {
    a.on = true;
    if (t < 39.6) {
      hands = [CROSS[0], CROSS[1]]; head += 0.16 + 0.02 * Math.sin(t * 0.6 + 1);
      lean += 0.01 * Math.sin(t * 0.45 + 2);
      head -= 0.05 * pulse(t, 30.6, 31.1, 31.6, 32.1);
    } else if (t < 41.2) {
      a.facing = turn(t, 39.6, 1, -1, 0.35);
      const unc = io(t, 40.0, 40.4);
      hands = [mixP(CROSS[0], REST[0], unc), mixP(CROSS[1], REST[1], unc)];
      hands[1] = mixP(hands[1], HOLD, io(t, 40.5, 40.9));
      head += K.lerp(0.14, 0.02, io(t, 39.7, 40.3));
    } else if (t < 44.4) {
      a.facing = -1;
      const u = io(t, 41.2, 42.0);
      a.X = K.lerp(B_STEP[0], B_STEP[1], u);
      if (t < 42.0) { const p = stepPose(u); p.hands = [REST[0], toLocal(a, JX, JY)]; return { ...a, pose: p }; }
      const sh = pulse(t, 42.0, 42.15, 42.85, 43.0) * Math.sin((t - 42.0) * Math.PI * 2 * 2.4) * 0.025;
      const jl = toLocal(a, JX, JY);
      hands[1] = [jl[0], jl[1] + sh];
      const emb = pulse(t, 43.0, 43.35, 43.75, 44.05);
      hands[0] = mixP(REST[0], toLocal(a, A_STEP[1] + 0.02 * MH, GY - 8 - 0.79 * MH), emb);
      if (t > 43.6) hands[1] = mixP(hands[1], CHEST, io(t, 43.6, 44.0));
      // he opens his hand towards his door: come in, eat with me
      const inv = io(t, 44.0, 44.3);
      if (t > 44.0) hands[1] = mixP(CHEST, [-0.12, -0.58], inv);
      lean += 0.04 * emb; head += 0.03 + 0.05 * emb;
    } else {
      // he goes in and comes out with a tray of bread and dates
      a.facing = turn(t, 44.4, -1, 1, 0.3);
      const ws = walkState('B', t); a.X = t < 44.6 ? B_STEP[1] : ws.X;
      if (t < 44.6) { hands[1] = mixP([-0.12, -0.58], REST[1], io(t, 44.3, 44.6)); a.pose = stand(lean, hands, head); return a; }
      if (ws.walking) return { ...a, pose: K.walkPose(ws.walking.dist, { lean: 0.05 }) };
      if (t < 45.85) {
        const inn = io(t, 45.2, 45.6);
        a.X = K.lerp(ws.X, BDX, inn); a.Y = K.lerp(GY - 8, DOORLANE.Y, inn); a.sc = K.lerp(1, DOORLANE.sc, inn); a.dim = inn; a.alpha = 1 - K.sstep(45.3, 45.6, t);
        return { ...a, pose: K.walkPose(0.5 + (t - 45.2) * 0.8, { lean: 0.05 }) };
      }
      const out = io(t, 45.85, 46.5);
      a.facing = -1; a.X = K.lerp(BDX, 590, out); a.Y = K.lerp(DOORLANE.Y, GY - 8, out); a.sc = K.lerp(DOORLANE.sc, 1, out); a.dim = 1 - out; a.alpha = K.sstep(45.85, 46.1, t);
      a.tray = true;
      const p = K.walkPose((t - 45.85) * 0.8, { lean: 0.04, swing: 0 }); p.hands = [[0.2, -0.56], [0.24, -0.55]];
      return { ...a, pose: p };
    }
    a.pose = stand(lean, hands, head); return a;
  }
  if (t >= 46.6) { a.on = true; return eater(a, t, 645, GY, -1, 1.7); }
  a.pose = stand(lean, hands, head); return a;
}
// C: the man in ivory (fasting, praying, giving; then the peacemaker)
function stateC(t) {
  const a = { who: 'C', X: 0, Y: CY, sc: 1, facing: 1, look: LOOK.C, on: false };
  let lean = 0.01, head = breathe(t, 2.1), hands = [REST[0], REST[1].slice()];
  if (t >= 12.6 && t < 17.4) {
    // fasting: he sits by the low wall before a few dates and a cup of water, facing the sunset; at sunset he takes a date
    a.on = true; a.X = 2080; a.Y = GY - 6; a.facing = -1;
    const reach = pulse(t, 15.95, 16.3, 16.35, 16.75), wait = 1 - io(t, 15.7, 16.0);
    const trayP = toLocal(a, TRAY1.X + 8, TRAY1.Y - 6);
    const hn = mixP([0.18, -0.2], [trayP[0], trayP[1] - 0.02], reach);
    const mouth = io(t, 16.4, 16.8);
    a.pose = K.sitPose({ lean: 0.08 + 0.3 * reach - 0.02 * mouth, hands: [[0.16, -0.18], mixP(hn, [0.07, -0.5], mouth)], headTilt: 0.12 * wait + 0.03 + breathe(t) - 0.04 * mouth });
    a.date = t > 16.3;
    return a;
  }
  if (t >= 20.0 && t < 24.8) {
    // charity: he walks up to the poor man and puts coins in his open hand
    a.on = true; a.Y = GY;
    const ws = walkState('C', t); a.X = ws.X;
    if (t < 23.9) {
      a.facing = 1;
      if (ws.walking || ws.before) return { ...a, pose: K.walkPose(ws.walking ? ws.walking.dist : 0, { lean: 0.05 }) };
      const give = io(t, 21.8, 22.3) * (1 - io(t, 22.6, 23.0));
      const np = toLocal(a, NPALM.X, NPALM.Y - 0.035 * MH);
      hands[1] = mixP(REST[1], np, give);
      hands[1] = mixP(hands[1], CHEST, io(t, 23.0, 23.4));
      lean += 0.28 * give; head += 0.1 * give + 0.06 * io(t, 23.0, 23.4);
      a.coins = t < 22.36;
    } else {
      a.facing = turn(t, 23.6, 1, -1, 0.3);
      if (ws.walking) return { ...a, pose: K.walkPose(ws.walking.dist, { lean: 0.05 }) };
      hands[1] = CHEST.slice();
    }
    a.pose = stand(lean, hands, head); return a;
  }
  if (t >= 27.2 && t < 46.6) {
    a.on = true;
    const ws = walkState('C', t); a.X = ws.X;
    if (t < 31.35) { a.facing = 1; a.pose = K.walkPose(ws.walking ? ws.walking.dist : 0, { lean: 0.05 }); return a; }
    if (t < 33.6) {
      // he stops between the two houses; he looks at the one, then at the other; he thinks
      a.facing = turn(t, 31.55, 1, -1, 0.35);
      if (t >= 32.45) a.facing = turn(t, 32.45, -1, 1, 0.35);
      if (t >= 33.25) a.facing = turn(t, 33.25, 1, -1, 0.3);
      const chin = pulse(t, 32.85, 33.15, 33.35, 33.55);
      hands[1] = mixP(REST[1], [0.075, -0.83], chin);
      head += 0.04 + 0.04 * chin;
      a.pose = stand(lean, hands, head); return a;
    }
    if (t < 34.55) { a.facing = -1; a.pose = K.walkPose(ws.walking ? ws.walking.dist : 0.6, { lean: 0.05 }); return a; }
    if (t < 37.0) {
      a.facing = -1;
      // a hand on the first man's shoulder
      const sh = pulse(t, 34.75, 35.1, 35.25, 35.55);
      hands[1] = mixP(REST[1], toLocal(a, AX + 0.06 * MH, GY - 8 - 0.78 * MH), sh);
      // open hands; he takes his hand
      const open = pulse(t, 35.6, 35.95, 36.0, 36.3);
      hands = [mixP(hands[0], [0.12, -0.56], open), mixP(hands[1], [0.16, -0.58], open)];
      hands[1] = mixP(hands[1], toLocal(a, AX + HOLD[0] * MH, GY - 8 + HOLD[1] * MH), io(t, 36.1, 36.5));
      a.facing = turn(t, 36.6, -1, 1, 0.35);
      if (t >= 36.6) { const hp = toLocal(a, AX + HOLD[0] * MH, GY - 8 + HOLD[1] * MH); hands = t < 36.78 ? [REST[0], hp] : [hp, REST[1]]; }
      head += 0.05 * sh + 0.03;
      a.pose = stand(lean, hands, head); return a;
    }
    if (t < 38.96) {
      // he walks him to the other man, holding his hand behind him
      a.facing = 1;
      const p = K.walkPose(ws.walking ? ws.walking.dist : 0, { lean: 0.04, swing: 0.2 });
      p.hands = [[-HOLD[0], HOLD[1]], p.hands[1]]; return { ...a, pose: p };
    }
    a.facing = 1;
    // a hand on the other man's shoulder; he turns
    const sh = pulse(t, 39.15, 39.5, 39.7, 40.05);
    hands[0] = mixP([-HOLD[0], HOLD[1]], REST[0], io(t, 38.96, 39.3));
    hands[1] = mixP(REST[1], toLocal(a, BX - 0.06 * MH, GY - 8 - 0.78 * MH), sh);
    // both their hands in his; he steps back and brings them together
    const take = io(t, 40.4, 40.9), back = io(t, 41.2, 42.0), rel = io(t, 42.05, 42.45);
    a.Y = K.lerp(CY, GY - 40, back); a.sc = K.lerp(1, 0.95, back); a.X = K.lerp(C_END3, JX + 4, back);
    const aH = [K.lerp(A_STEP[0], A_STEP[1], back) + HOLD[0] * MH, GY - 8 + HOLD[1] * MH];
    const bH = [K.lerp(B_STEP[0], B_STEP[1], back) - HOLD[0] * MH, GY - 8 + HOLD[1] * MH];
    if (t >= 40.4) {
      hands = [mixP(REST[0], toLocal(a, aH[0], aH[1] - 0.02 * MH), take * (1 - rel)), mixP(REST[1], toLocal(a, bH[0], bH[1] - 0.02 * MH), take * (1 - rel))];
      hands[1] = mixP(hands[1], CHEST, io(t, 42.6, 43.1) * (1 - io(t, 45.4, 45.8)));
      lean += 0.06 * take * (1 - rel); head += 0.06 * take * (1 - rel) + 0.07 * pulse(t, 43.0, 43.2, 43.3, 43.5);
    }
    a.pose = stand(lean, hands, head); return a;
  }
  if (t >= 46.6) { a.on = true; return eater(a, t, 522, GY - 34, 1, 3.1, 0.95); }
  a.pose = stand(lean, hands, head); return a;
}
// the poor man by the wall (charity)
const NPOS = { X: 300, Y: GY - 8 };
const NPALM = { X: NPOS.X - 0.2 * MH, Y: NPOS.Y - 0.3 * MH };
function stateN(t) {
  const a = { who: 'N', X: NPOS.X, Y: NPOS.Y, sc: 1, facing: -1, look: LOOK.N, on: t >= 20.0 && t < 24.8 };
  const close = io(t, 22.95, 23.4), bow = io(t, 23.1, 23.6);
  const open = io(t, 20.9, 21.5);
  const palm = mixP([0.16, -0.17], [0.2, -0.3], open);
  a.pose = K.sitPose({ lean: 0.1 + 0.08 * bow, hands: [[0.15, -0.17], mixP(palm, [0.06, -0.56], close)], headTilt: 0.16 - 0.08 * open + 0.16 * bow + breathe(t, 0.6) });
  a.coinsIn = t >= 22.55 && t < 23.0;
  return a;
}
// the group of men: two facing two in the lane, turned towards EACH OTHER, nodding to one another (agreeing among
// themselves); nobody faces the frame edge or the camera, there is no common addressee
const GPOS = [[-1190, GY - 12, 1], [-1110, GY + 10, 1], [-1000, GY - 6, -1], [-925, GY + 12, -1]];
function groupStates(t) {
  return GPOS.map(([X, Y, f], i) => {
    // the two pairs nod in turn, as in a conversation (left pair, right pair, left, right)
    const o = f > 0 ? 0 : 0.32, d = 0.06 * (i % 2);
    const nod = pulse(t, 25.15 + o + d, 25.33 + o + d, 25.38 + o + d, 25.56 + o + d) + pulse(t, 25.85 + o + d, 26.03 + o + d, 26.08 + o + d, 26.26 + o + d)
      + pulse(t, 26.6 + o + d, 26.78 + o + d, 26.83 + o + d, 27.0 + o + d);
    // an open hand towards the man opposite, a hand on the chest: agreeing with one another
    const open = i === 1 ? pulse(t, 24.9, 25.2, 25.9, 26.2) : i === 2 ? pulse(t, 26.0, 26.3, 26.9, 27.2) : 0;
    let hands = i === 0 ? [[0.06, -0.47], [0.08, -0.47]] : i === 3 ? [REST[0], CHEST] : [REST[0], REST[1]];
    if (open > 0) hands = [hands[0], mixP(hands[1], [0.22, -0.58], open)];
    return { who: 'G' + i, X, Y, sc: 1, facing: f, look: GROUP[i], on: true,
      pose: stand(0.03 + 0.01 * Math.sin(t * 0.6 + i), hands, 0.05 + 0.1 * nod + breathe(t, i * 1.3)) };
  });
}
// eating together: sitting cross-legged around the tray; each hand goes to the tray and back, in turn
function eater(a, t, X, Y, f, ph, sc = 1) {
  a.X = X; a.Y = Y; a.facing = f; a.sc = sc;
  const cyc = 3.4, u = ((t - 46.6 + ph) % cyc) / cyc;
  const reach = Math.sin(Math.PI * K.clamp(u / 0.35)) * (u < 0.35 ? 1 : 0);
  const mouth = u >= 0.35 && u < 0.6 ? Math.sin(Math.PI * (u - 0.35) / 0.25) : 0;
  const tr = toLocal(a, SUFRA.X - f * 0.1 * MH, SUFRA.Y - 0.02 * MH);
  const hn = mixP(mixP([0.18, -0.18], [tr[0], tr[1]], reach), [0.07, -0.5], mouth);
  a.pose = K.sitPose({ lean: 0.07 + 0.3 * reach, hands: [[0.16, -0.17], hn], headTilt: 0.06 + 0.08 * reach - 0.03 * mouth + breathe(t, ph) });
  return a;
}
function passerState(p, t) {
  const back = p.lane === 'back', sc = back ? BACK.sc : 1, Y = back ? BACK.Y : GY + 34, X = p.x0 + p.dir * p.v * (t - p.t0);
  return { X, Y, sc, facing: p.dir, look: PASS_LOOKS[p.look], pose: K.walkPose((p.v * Math.max(0, t - p.t0)) / (MH * sc), { lean: 0.04 }), passer: true, on: true };
}

// ------------------------------------------------------------------ props
const TRAY1 = { X: 1985, Y: GY + 4 };                       // the fasting man's dates and cup
const SUFRA = { X: 522, Y: GY + 12 };                       // the shared tray
const GOLD = '#f0bf4a', GOLDL = '#fff0b0', GOLDD = '#a87a22';
function date(ctx, x, y, r, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.fillStyle = '#5a2412'; ctx.beginPath(); ctx.ellipse(0, 0, r, r * 0.62, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = K.rgba('#ffcf9a', 0.35); ctx.beginPath(); ctx.ellipse(-r * 0.3, -r * 0.2, r * 0.4, r * 0.16, -0.3, 0, K.TAU); ctx.fill();
  ctx.restore();
}
// a low round copper tray seen from the side (x, y = centre on the ground; r px)
function trayDisc(ctx, x, y, r) {
  ctx.save(); ctx.globalAlpha *= 0.45; ctx.drawImage(K.glowSprite('#1a0e06'), x - r * 1.25, y - r * 0.2, r * 2.5, r * 0.4); ctx.restore();
  ctx.fillStyle = '#7a4424'; ctx.beginPath(); ctx.ellipse(x, y - r * 0.05, r, r * 0.26, 0, 0, K.TAU); ctx.fill();
  const g = ctx.createLinearGradient(x - r, 0, x + r, 0); g.addColorStop(0, '#a8602e'); g.addColorStop(0.5, '#d8904a'); g.addColorStop(1, '#8a4e26');
  ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x, y - r * 0.1, r, r * 0.25, 0, 0, K.TAU); ctx.fill();
  ctx.strokeStyle = K.rgba('#ffd8a0', 0.45); ctx.lineWidth = Math.max(1, r * 0.03); ctx.beginPath(); ctx.ellipse(x, y - r * 0.1, r * 0.82, r * 0.2, 0, 0, K.TAU); ctx.stroke();
}
function cup(ctx, x, y, h) {
  ctx.fillStyle = '#9a5a36'; ctx.beginPath(); ctx.moveTo(x - h * 0.42, y - h); ctx.lineTo(x + h * 0.42, y - h); ctx.lineTo(x + h * 0.32, y); ctx.lineTo(x - h * 0.32, y); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#6a8a9a'; ctx.beginPath(); ctx.ellipse(x, y - h, h * 0.42, h * 0.1, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = K.rgba('#ffffff', 0.18); ctx.fillRect(x - h * 0.3, y - h * 0.9, h * 0.1, h * 0.75);
}
function fastTray(ctx, cam, t) {
  const [x, y, z] = S(cam, TRAY1.X, TRAY1.Y), r = 0.12 * MH * z;
  if (x < -300 || x > W + 300) return;
  trayDisc(ctx, x, y, r);
  const n = t > 16.3 ? 4 : 5;
  for (let k = 0; k < n; k++) date(ctx, x - r * 0.55 + k * r * 0.22, y - r * 0.2 - (k % 2) * r * 0.06, r * 0.13, 0.3 * (k % 3 - 1));
  cup(ctx, x + r * 0.55, y - r * 0.12, r * 0.42);
}
// the shared tray: round bread, a heap of dates in a bowl, a water jug beside
function sufra(ctx, cam, t) {
  const [x, y, z] = S(cam, SUFRA.X, SUFRA.Y), r = 0.2 * MH * z;
  if (x < -400 || x > W + 400) return;
  // the reed mat under them
  const [m0, my] = S(cam, 340, GY + 6), [m1] = S(cam, 720, GY + 6);
  ctx.fillStyle = '#b08a52'; ctx.beginPath(); ctx.ellipse((m0 + m1) / 2, my, (m1 - m0) / 2, 16 * z, 0, 0, K.TAU); ctx.fill();
  ctx.strokeStyle = K.rgba('#6a4a24', 0.35); ctx.lineWidth = Math.max(1, 1.5 * z);
  for (let k = -3; k <= 3; k++) { ctx.beginPath(); ctx.ellipse((m0 + m1) / 2, my, (m1 - m0) / 2 * (0.3 + 0.1 * (k + 3)), 16 * z * (0.3 + 0.1 * (k + 3)), 0, 0, K.TAU); ctx.stroke(); }
  trayDisc(ctx, x, y, r);
  const eaten = K.clamp((t - 46.6) / 12);
  // two round loaves
  for (const [dx, dy, s] of [[-0.42, -0.1, 0.34], [0.36, -0.14, 0.3]]) {
    const bx = x + dx * r, by = y + dy * r, br = s * r * (1 - 0.25 * eaten * (dx < 0 ? 1 : 0.6));
    ctx.fillStyle = '#c8924e'; ctx.beginPath(); ctx.ellipse(bx, by, br, br * 0.3, 0, 0, K.TAU); ctx.fill();
    ctx.fillStyle = '#e4b06a'; ctx.beginPath(); ctx.ellipse(bx, by - br * 0.06, br * 0.86, br * 0.22, 0, 0, K.TAU); ctx.fill();
    ctx.fillStyle = K.rgba('#8a5a2a', 0.5); for (let k = 0; k < 5; k++) { ctx.beginPath(); ctx.arc(bx + (k - 2) * br * 0.3, by - br * 0.08, br * 0.04, 0, K.TAU); ctx.fill(); }
  }
  // the bowl of dates
  ctx.fillStyle = '#6a3a20'; ctx.beginPath(); ctx.ellipse(x, y - r * 0.18, r * 0.26, r * 0.1, 0, 0, Math.PI); ctx.fill();
  ctx.fillStyle = '#8a4a26'; ctx.beginPath(); ctx.moveTo(x - r * 0.26, y - r * 0.2); ctx.quadraticCurveTo(x, y + r * 0.06, x + r * 0.26, y - r * 0.2); ctx.closePath(); ctx.fill();
  const nd = Math.round(11 - 5 * eaten);
  for (let k = 0; k < nd; k++) date(ctx, x + ((k % 6) - 2.5) * r * 0.075, y - r * 0.24 - Math.floor(k / 6) * r * 0.06, r * 0.05, 0.4 * ((k % 3) - 1));
  // the water jug
  const jx = x + r * 1.05, jy = y - r * 0.02, jh = r * 0.62;
  ctx.fillStyle = '#b5683e'; ctx.beginPath(); ctx.moveTo(jx - jh * 0.14, jy); ctx.bezierCurveTo(jx - jh * 0.42, jy - jh * 0.2, jx - jh * 0.36, jy - jh * 0.66, jx - jh * 0.12, jy - jh * 0.78);
  ctx.lineTo(jx - jh * 0.14, jy - jh); ctx.lineTo(jx + jh * 0.14, jy - jh); ctx.lineTo(jx + jh * 0.12, jy - jh * 0.78); ctx.bezierCurveTo(jx + jh * 0.36, jy - jh * 0.66, jx + jh * 0.42, jy - jh * 0.2, jx + jh * 0.14, jy); ctx.closePath(); ctx.fill();
  ctx.fillStyle = K.rgba('#ffffff', 0.16); ctx.beginPath(); ctx.ellipse(jx + jh * 0.12, jy - jh * 0.45, jh * 0.06, jh * 0.2, 0.2, 0, K.TAU); ctx.fill();
}
// the tray carried out of the house (in his two hands)
function carriedTray(ctx, a) {
  const H = a.pose._hands; if (!H) return;
  const s = a.screen.s, f = a.facing, x = a.screen.sx + f * ((H[0][0] + H[1][0]) / 2) * s, y = a.screen.sy + ((H[0][1] + H[1][1]) / 2) * s - 0.01 * s, r = 0.15 * s;
  ctx.fillStyle = '#7a4424'; ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.22, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = '#d8904a'; ctx.beginPath(); ctx.ellipse(x, y - r * 0.05, r, r * 0.2, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = '#e4b06a'; ctx.beginPath(); ctx.ellipse(x - r * 0.35, y - r * 0.12, r * 0.3, r * 0.09, 0, 0, K.TAU); ctx.fill();
  ctx.beginPath(); ctx.ellipse(x + r * 0.3, y - r * 0.14, r * 0.26, r * 0.08, 0, 0, K.TAU); ctx.fill();
  for (let k = 0; k < 6; k++) date(ctx, x + (k - 2.5) * r * 0.08, y - r * 0.2 - (k % 2) * r * 0.05, r * 0.06, 0.3);
}
function coin(ctx, x, y, r, tilt = 0.55, sh = 0) {
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = GOLDD; ctx.beginPath(); ctx.ellipse(0, r * 0.12, r, r * tilt, 0, 0, K.TAU); ctx.fill();
  const g = ctx.createLinearGradient(-r, -r, r, r); g.addColorStop(0, GOLDL); g.addColorStop(0.45, GOLD); g.addColorStop(1, K.shade(GOLD, -0.2));
  ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, 0, r, r * tilt, 0, 0, K.TAU); ctx.fill();
  ctx.strokeStyle = K.rgba(GOLDD, 0.7); ctx.lineWidth = Math.max(0.8, r * 0.1); ctx.beginPath(); ctx.ellipse(0, 0, r * 0.72, r * 0.72 * tilt, 0, 0, K.TAU); ctx.stroke();
  if (sh > 0) { ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = sh; ctx.fillStyle = '#fff2c0'; ctx.beginPath(); ctx.ellipse(-r * 0.3, -r * 0.18 * tilt, r * 0.35, r * 0.12, -0.3, 0, K.TAU); ctx.fill(); }
  ctx.restore();
}
// the coins: in his hand, falling into the open palm (22.36 .. 22.55), lying in the palm until it closes
let CHAND = null, NHAND = null;
function coinsFx(ctx, t, z) {
  if (t < 21.6 || t > 23.05 || !CHAND || !NHAND) return;
  const r = 0.017 * MH * z;
  for (let k = 0; k < 3; k++) {
    const t0 = 22.36 + k * 0.05, u = K.clamp((t - t0) / 0.18);
    const p0 = [CHAND[0] + (k - 1) * r * 0.9, CHAND[1] + r * 0.3], p1 = [NHAND[0] + (k - 1) * r * 1.1, NHAND[1] - r * 0.6 - (k % 2) * r * 0.5];
    const x = K.lerp(p0[0], p1[0], u), y = K.lerp(p0[1], p1[1], u * u);
    coin(ctx, x, y, r, 0.5 + 0.3 * Math.sin(u * 6 + k), 0.4 + 0.4 * Math.sin(t * 9 + k));
  }
  if (t > 22.5 && t < 22.75) K.glow(ctx, NHAND[0], NHAND[1] - r, r * 6, GOLDL, 0.25 * Math.sin(Math.PI * (t - 22.5) / 0.25));
}

// ------------------------------------------------------------------ setup: walks, painted facades
function setup(k, d) {
  K = k; D = d;
  for (const e of D.sfx || []) {
    if (e.type !== 'steps' || !e.who) continue;
    (WALKS[e.who] = WALKS[e.who] || []).push({ a: e.start, b: e.end, x0: e.x0, dir: e.dir, V: (STEP * MH) / e.period, at: e.start });
  }
  for (const w of Object.values(WALKS)) w.sort((p, q) => p.at - q.at);
  [TL, TLX] = K.mk(W, H); [MSK, MSKX] = K.mk(W, H); [LO, LOX] = K.mk(W / 2, H / 2); [BUF, BUFX] = K.mk(W, H);
  for (const f of FACS) SPR.push(paintFacade(f));
  let X = -3600, i = 0;
  while (X < 4600) {
    const r = K.rnd(i, 3);
    let type = r < 0.5 ? 'house' : r < 0.8 ? 'palm' : 'house2';
    if (i === 12 || i === 33) type = 'minaret';
    if (i === 8 || i === 22 || i === 29) type = 'dome';
    const w = type === 'palm' ? 60 : type === 'minaret' ? 230 : K.rr(i, 4, 140, 260);
    MID.push({ X, w, h: type === 'palm' ? K.rr(i, 5, 260, 380) : type === 'minaret' ? 150 : K.rr(i, 5, 120, 300), type, k: K.rr(i, 6, -0.07, 0.07), i });
    X += (type === 'palm' ? K.rr(i, 7, 50, 140) : w * K.rr(i, 8, 0.75, 1.05));
    i++;
  }
  for (const [lit, sh] of [['#fffaf2', '#c3cddd'], ['#ffdcb0', '#c08a96'], ['#334070', '#151c3c']]) {
    const [c, x] = K.mk(2400, 820);
    for (let i = 0; i < 15; i++) {
      const cx = K.rnd(i, 511) * 2400, cy = 140 + Math.pow(K.rnd(i, 512), 0.8) * 600, L = 260 + K.rnd(i, 513) * 520, T = 26 + K.rnd(i, 514) * 40 * (cy / 820 + 0.4);
      for (let k = 0; k < 60; k++) {
        const u = K.rnd(i * 97 + k, 505) - 0.5, v = K.rnd(i * 97 + k, 506), dx = u * L, bump = Math.cos(u * Math.PI) * T;
        const yy = cy - v * bump, col = K.mix(sh, lit, Math.pow(v, 0.7));
        for (const ox of [0, 2400, -2400]) K.dab(x, cx + dx + ox, yy, 50 + K.rnd(i * 97 + k, 507) * 140 * Math.cos(u * 2.6), 6 + 14 * K.rnd(i * 97 + k, 508), (K.rnd(i * 97 + k, 509) - 0.5) * 0.06, col, 0.35, i * 1000 + k, 4);
      }
    }
    CLOUD.push(c);
  }
  for (let j = 0; j < 64; j++) FARP.push({ X: -3600 + j * 150 + K.rr(j, 9, -40, 40), h: K.rr(j, 10, 70, 140), i: j });
}

// ------------------------------------------------------------------ painting a facade (once, at PS x resolution)
function wallPath(x, f, wob) {
  const w = f.w, h = f.h;
  x.beginPath(); x.moveTo(-2, 4);
  x.lineTo(-1, -h * 0.5);
  x.lineTo(2, -h + 2);
  for (let u = 2; u <= w - 2; u += 12) x.lineTo(u, -h + wob * (K.rnd(u, f.seed) - 0.5));
  x.lineTo(w - 2, -h + 2);
  x.lineTo(w + 1, -h * 0.5); x.lineTo(w + 2, 4); x.closePath();
}
function paintFacade(f) {
  const pad = 40, top = 90, w = f.w, h = f.h;
  const [c, x] = K.mk((w + 2 * pad) * PS, (h + top + 6) * PS);
  x.setTransform(PS, 0, 0, PS, pad * PS, (h + top) * PS);
  const col = f.col, S0 = f.seed;
  const g = x.createLinearGradient(0, -h, 0, 0);
  g.addColorStop(0, K.shade(col, 0.08)); g.addColorStop(0.7, col); g.addColorStop(1, K.shade(col, -0.16));
  wallPath(x, f, 3); x.fillStyle = g; x.fill();
  x.save(); wallPath(x, f, 3); x.clip();
  for (let i = 0; i < (w * h) / 260; i++) {
    const cx = K.rnd(i, S0) * w, cy = -K.rnd(i, S0 + 1) * h;
    K.dab(x, cx, cy, 18 + K.rnd(i, S0 + 2) * 60, 3 + K.rnd(i, S0 + 3) * 7, (K.rnd(i, S0 + 4) - 0.5) * 0.25, K.shade(col, (K.rnd(i, S0 + 5) - 0.5) * 0.18), 0.32, i + S0 * 1000, 3);
  }
  const nPatch = f.kind === 'wall' ? 3 : 2;
  for (let p = 0; p < nPatch; p++) {
    const px = K.rr(p, S0 + 6, 20, w - 80), py = -K.rr(p, S0 + 7, 30, h - 60), pw = K.rr(p, S0 + 8, 40, 90), ph = K.rr(p, S0 + 9, 24, 50);
    x.save(); x.beginPath(); x.ellipse(px + pw / 2, py, pw / 2, ph / 2, 0, 0, K.TAU); x.clip();
    x.fillStyle = K.shade(col, -0.12); x.fillRect(px, py - ph, pw, ph * 2);
    x.strokeStyle = K.rgba(K.shade(col, -0.4), 0.55); x.lineWidth = 1.4;
    for (let r = 0; r < 5; r++) {
      const yy = py - ph / 2 + r * 11; x.beginPath(); x.moveTo(px, yy); x.lineTo(px + pw, yy); x.stroke();
      for (let b = 0; b < 5; b++) { const xx = px + ((b + (r % 2) * 0.5) * pw) / 4; x.beginPath(); x.moveTo(xx, yy); x.lineTo(xx, yy + 11); x.stroke(); }
    }
    x.restore();
  }
  const gg = x.createLinearGradient(0, -60, 0, 0); gg.addColorStop(0, K.rgba('#3a2414', 0)); gg.addColorStop(1, K.rgba('#3a2414', 0.32));
  x.fillStyle = gg; x.fillRect(-4, -60, w + 8, 64);
  for (let s = 0; s < w / 30; s++) {
    const sx = K.rr(s, S0 + 10, 6, w - 6), L = K.rr(s, S0 + 11, 30, 120);
    const sg = x.createLinearGradient(0, -h + 20, 0, -h + 20 + L); sg.addColorStop(0, K.rgba('#5a3e28', 0.16)); sg.addColorStop(1, K.rgba('#5a3e28', 0));
    x.fillStyle = sg; x.fillRect(sx, -h + 20, K.rr(s, S0 + 12, 3, 9), L);
  }
  if (f.kind === 'wall') {
    x.strokeStyle = K.rgba('#3a2414', 0.4); x.lineWidth = 1.4;
    for (let q = 0; q < 4; q++) {
      let cx = K.rr(q, S0 + 13, 10, w - 10), cy = -K.rr(q, S0 + 14, 20, h - 30);
      x.beginPath(); x.moveTo(cx, cy);
      for (let st = 0; st < 5; st++) { cx += K.rr(q * 7 + st, S0 + 15, -10, 10); cy += K.rr(q * 7 + st, S0 + 16, 8, 18); x.lineTo(cx, cy); }
      x.stroke();
    }
  }
  const eg = x.createLinearGradient(0, 0, w, 0);
  eg.addColorStop(0, K.rgba('#fff4dc', 0.16)); eg.addColorStop(0.08, K.rgba('#fff4dc', 0)); eg.addColorStop(0.9, K.rgba('#2a1a10', 0)); eg.addColorStop(1, K.rgba('#2a1a10', 0.22));
  x.fillStyle = eg; x.fillRect(-4, -h - 10, w + 8, h + 14);
  x.restore();
  x.fillStyle = K.shade(col, 0.05);
  if (f.par === 'crenel') {
    x.fillRect(-4, -h - 8, w + 8, 12);
    for (let u = 6; u < w - 10; u += 26) { x.beginPath(); x.moveTo(u, -h - 7); x.lineTo(u + 9, -h - 26); x.lineTo(u + 18, -h - 7); x.closePath(); x.fill(); }
    x.fillStyle = K.rgba('#2a1a10', 0.2); x.fillRect(-4, -h + 4, w + 8, 5);
  } else if (f.par === 'flat') {
    x.fillRect(-6, -h - 10, w + 12, 14); x.fillStyle = K.rgba('#2a1a10', 0.22); x.fillRect(-6, -h + 4, w + 12, 5);
  } else if (f.par === 'round') {
    x.beginPath(); x.moveTo(-3, -h + 4);
    for (let u = 0; u <= w; u += 4) x.lineTo(u, -h - 6 - 5 * Math.abs(Math.sin((u / w) * Math.PI * Math.round(w / 70))));
    x.lineTo(w + 3, -h + 4); x.closePath(); x.fill();
  }
  if (f.kind !== 'wall') {
    for (let u = 22; u < w - 16; u += 40) {
      x.fillStyle = K.rgba('#2a1a10', 0.25); x.fillRect(u + 2, -h + 30, 11, 10);
      x.fillStyle = '#6e4c30'; x.beginPath(); x.roundRect(u, -h + 26, 11, 9, 3); x.fill();
    }
  }
  for (const wd of f.wins || []) paintWindow(x, f, wd);
  if (f.niche) {
    const [nx, ny] = f.niche;
    x.fillStyle = K.shade(col, -0.35); x.beginPath(); x.moveTo(nx - 14, ny); x.lineTo(nx - 14, ny - 26); x.arc(nx, ny - 26, 14, Math.PI, 0); x.lineTo(nx + 14, ny); x.closePath(); x.fill();
    x.fillStyle = '#8a5a34'; x.beginPath(); x.ellipse(nx, ny - 5, 9, 4, 0, 0, K.TAU); x.fill();
  }
  const dr = f.door;
  if (dr) {
    const { x: dx, w: dw, h: dh } = dr, r = dw / 2;
    const arch = () => { x.beginPath(); x.moveTo(dx, 0); x.lineTo(dx, -dh + r); x.arc(dx + r, -dh + r, r, Math.PI, 0); x.lineTo(dx + dw, 0); x.closePath(); };
    x.save(); x.translate(dx + r, -dh / 2); x.scale(1.14, 1.06); x.translate(-(dx + r), dh / 2);
    arch(); x.fillStyle = K.shade(col, 0.12); x.fill(); x.restore();
    arch(); x.fillStyle = '#24170f'; x.fill();
    if (dr.k === 'wood') {
      x.save(); arch(); x.clip();
      x.fillStyle = dr.col; x.fillRect(dx, -dh - 4, dw, dh + 4);
      x.strokeStyle = K.rgba('#000000', 0.25); x.lineWidth = 1.6;
      for (let u = dx + dw / 5; u < dx + dw; u += dw / 5) { x.beginPath(); x.moveTo(u, -dh); x.lineTo(u, 0); x.stroke(); }
      x.fillStyle = K.rgba('#1a120c', 0.6);
      for (const yy of [-dh * 0.7, -dh * 0.4, -dh * 0.12]) for (let u = dx + 10; u < dx + dw - 6; u += 14) { x.beginPath(); x.arc(u, yy, 1.8, 0, K.TAU); x.fill(); }
      const sh = x.createLinearGradient(dx, 0, dx + dw, 0); sh.addColorStop(0, K.rgba('#000000', 0.28)); sh.addColorStop(0.3, K.rgba('#000000', 0)); sh.addColorStop(1, K.rgba('#000000', 0.12));
      x.fillStyle = sh; x.fillRect(dx, -dh, dw, dh);
      x.restore();
      x.fillStyle = '#3a2a1c'; x.beginPath(); x.arc(dx + dw * 0.78, -dh * 0.45, 3.2, 0, K.TAU); x.fill();
    } else {
      const ig = x.createLinearGradient(0, -dh, 0, 0); ig.addColorStop(0, '#1c120c'); ig.addColorStop(1, '#3a2618');
      x.save(); arch(); x.clip(); x.fillStyle = ig; x.fillRect(dx, -dh, dw, dh); x.restore();
    }
    x.fillStyle = K.shade(col, -0.22); x.beginPath(); x.roundRect(dx - 8, -6, dw + 16, 8, 3); x.fill();
  }
  // a bench of packed earth by the doors of the two men (mastaba)
  if (f.kind === 'homeA' || f.kind === 'homeB') {
    const bx = f.kind === 'homeA' ? f.door.x + f.door.w + 20 : 20, bw = f.kind === 'homeA' ? 130 : 110;
    x.fillStyle = K.shade(col, -0.1); x.beginPath(); x.roundRect(bx, -44, bw, 44, [6, 6, 0, 0]); x.fill();
    x.fillStyle = K.shade(col, 0.1); x.fillRect(bx, -44, bw, 6);
  }
  return { c, f, pad, top, X0: f.x0 - pad, Y0: BASE - h - top, w: w + 2 * pad, h: h + top + 6 };
}
function paintWindow(x, f, wd) {
  const [cx, cy, kind, ww = 0, wh = 0, shutter = '#6e4a2c'] = wd;
  const dark = '#22160e';
  let rect;
  if (kind === 'square') {
    x.fillStyle = K.shade(f.col, 0.1); x.fillRect(cx - 30, cy - 30, 60, 60);
    x.fillStyle = dark; x.fillRect(cx - 24, cy - 24, 48, 48);
    x.strokeStyle = '#5a3c24'; x.lineWidth = 3; for (let k = -1; k <= 1; k++) { x.beginPath(); x.moveTo(cx + k * 12, cy - 24); x.lineTo(cx + k * 12, cy + 24); x.stroke(); }
    x.fillStyle = '#6a4a30'; x.fillRect(cx - 30, cy + 24, 60, 6);
    rect = [cx - 24, cy - 24, 48, 48];
  } else if (kind === 'arch') {
    const w2 = 26, h2 = 62;
    x.fillStyle = K.shade(f.col, 0.1); x.beginPath(); x.roundRect(cx - w2 - 6, cy - h2 / 2 - 6, 2 * w2 + 12, h2 + 12, [w2 + 6, w2 + 6, 2, 2]); x.fill();
    x.fillStyle = dark; x.beginPath(); x.roundRect(cx - w2, cy - h2 / 2, 2 * w2, h2, [w2, w2, 1, 1]); x.fill();
    x.fillStyle = shutter;
    x.beginPath(); x.roundRect(cx - w2 - 16, cy - h2 / 2 + 10, 14, h2 - 10, 2); x.fill();
    x.beginPath(); x.roundRect(cx + w2 + 2, cy - h2 / 2 + 10, 14, h2 - 10, 2); x.fill();
    x.strokeStyle = K.rgba('#000000', 0.25); x.lineWidth = 1.2;
    for (const sx of [cx - w2 - 9, cx + w2 + 9]) for (let k = 0; k < 6; k++) { x.beginPath(); x.moveTo(sx - 5, cy - h2 / 2 + 16 + k * 8); x.lineTo(sx + 5, cy - h2 / 2 + 16 + k * 8); x.stroke(); }
    rect = [cx - w2, cy - h2 / 2, 2 * w2, h2];
  } else if (kind === 'lattice') {
    const bw = ww, bh = wh, x0 = cx - bw / 2, y0 = cy - bh / 2;
    x.fillStyle = K.rgba('#2a1a10', 0.25); x.fillRect(x0 + 6, y0 + 8, bw, bh + 6);
    x.fillStyle = '#6a4428'; x.fillRect(x0 - 6, y0 - 12, bw + 12, 12);
    x.fillStyle = '#7a5232'; x.fillRect(x0, y0, bw, bh);
    x.fillStyle = '#3a2416'; x.fillRect(x0 + 8, y0 + 8, bw - 16, bh - 22);
    x.save(); x.beginPath(); x.rect(x0 + 8, y0 + 8, bw - 16, bh - 22); x.clip();
    x.strokeStyle = '#8a6040'; x.lineWidth = 2.2;
    for (let u = -bh; u < bw + bh; u += 11) { x.beginPath(); x.moveTo(x0 + u, y0); x.lineTo(x0 + u + bh, y0 + bh); x.stroke(); x.beginPath(); x.moveTo(x0 + u + bh, y0); x.lineTo(x0 + u, y0 + bh); x.stroke(); }
    x.restore();
    x.fillStyle = '#6a4428'; x.fillRect(x0 - 4, y0 + bh - 14, bw + 8, 14);
    for (const bx of [x0 + 10, x0 + bw - 22]) { x.beginPath(); x.moveTo(bx, y0 + bh); x.lineTo(bx + 12, y0 + bh); x.lineTo(bx + 6, y0 + bh + 22); x.closePath(); x.fill(); }
    rect = [x0 + 8, y0 + 8, bw - 16, bh - 22];
  }
  if (rect) WINS.push({ X: f.x0 + rect[0] + rect[2] / 2, Y: BASE + rect[1] + rect[3] / 2, w: rect[2], h: rect[3], lit: K.rnd(WINS.length, 77) < 0.6, k: K.rnd(WINS.length, 78), kind, house: f.kind });
}

// ------------------------------------------------------------------ drawing helpers
function S(cam, X, Y, p = 1) { return K.proj(cam, X, Y, p); }
function drawActor(ctx, cam, a, P) {
  const [sx, sy, z] = S(cam, a.X, a.Y), s = MH * z * (a.sc || 1), al = a.alpha ?? 1;
  if (sx < -s || sx > W + s || sy - s > H + 50 || sy < -50 || al <= 0.01) return;
  const light = { dir: P.dir, rim: P.rim, rimA: P.rimA * (1 - 0.6 * (a.dim || 0)), key: '#fff1da', keyA: 0.14 * (1 - (a.dim || 0)), amb: '#2a1c14', ambA: 0.32 * (a.dim || 0) + (a.passer ? 0.1 : 0), tex: 0.12 };
  castShadow(ctx, sx, sy, s, P, a);
  K.figure(ctx, sx, sy, s, a.facing, a.pose, a.look, light, { shadowA: 0.42 * al, alpha: al });
  a.screen = { sx, sy, s, z };
  const Hh = a.pose._hands;
  if (!Hh) return;
  const pt = (h) => [sx + a.facing * h[0] * s, sy + h[1] * s];
  if (a.date) { const p = pt(Hh[1]); date(ctx, p[0] + a.facing * 0.012 * s, p[1] - 0.01 * s, 0.016 * s, 0.6); }
  if (a.who === 'C' && CUR_T >= 20.0 && CUR_T < 24.8) { CHAND = pt(Hh[1]); if (a.coins) { coin(ctx, CHAND[0] + a.facing * 0.01 * s, CHAND[1] - 0.014 * s, 0.017 * s, 0.5, 0.5); } }
  if (a.who === 'N') { NHAND = pt(Hh[1]); if (a.coinsIn) for (let k = 0; k < 3; k++) coin(ctx, NHAND[0] + (k - 1) * 0.018 * s, NHAND[1] - 0.01 * s - (k % 2) * 0.008 * s, 0.017 * s, 0.5, 0.3); }
  if (a.tray) carriedTray(ctx, a);
}
function castShadow(ctx, sx, sy, s, P, a) {
  const L = P.shadowL;
  if (L <= 0.05) return;
  ctx.save(); ctx.globalAlpha = 0.2 * Math.min(1, L) * (1 - 0.7 * (a.dim || 0)) * (a.alpha ?? 1);
  ctx.translate(sx, sy); ctx.transform(1, 0, P.dir * L * 0.9, 0.12, 0, 0);
  ctx.drawImage(K.glowSprite('#1a0e06'), -s * 0.16, -s * 1.0, s * 0.32, s * 1.0);
  ctx.restore();
}
function ground(x, cam, t, P) {
  const yb = S(cam, 0, BASE)[1];
  const g = x.createLinearGradient(0, yb, 0, H);
  g.addColorStop(0, K.shade(P.ground, 0.04)); g.addColorStop(0.35, P.ground); g.addColorStop(1, P.groundD);
  x.fillStyle = g; x.fillRect(0, yb - 2, W, H - yb + 2);
  const z = cam.z, Xa = cam.x - cam.cx / z - 100, Xb = cam.x + (W - cam.cx) / z + 100;
  for (let i = Math.floor(Xa / 34); i < Xb / 34; i++) {
    const X = i * 34 + K.rr(i, 55, 0, 30), Y = BASE + 24 + Math.pow(K.rnd(i, 56), 1.3) * 520;
    const [px, py] = S(cam, X, Y), r = (2 + 5 * K.rnd(i, 57)) * z;
    if (py > H + 10) continue;
    x.fillStyle = K.rgba(K.rnd(i, 58) < 0.5 ? '#6a4a30' : '#f4e2c4', 0.3 + 0.2 * K.rnd(i, 59));
    x.beginPath(); x.ellipse(px, py, r * 1.6, r * 0.7, 0, 0, K.TAU); x.fill();
  }
  for (const [Y, a] of [[BASE + 110, 0.12], [BASE + 150, 0.08]]) {
    x.strokeStyle = K.rgba('#6a4a30', a); x.lineWidth = 6 * z; x.beginPath();
    for (let sx = -20; sx <= W + 20; sx += 20) { const X = (sx - cam.cx) / z + cam.x; const yy = S(cam, X, Y + 6 * Math.sin(X / 300))[1]; sx === -20 ? x.moveTo(sx, yy) : x.lineTo(sx, yy); }
    x.stroke();
  }
  const ao = x.createLinearGradient(0, yb - 4, 0, yb + 34 * z); ao.addColorStop(0, K.rgba('#2a1608', 0.4)); ao.addColorStop(1, K.rgba('#2a1608', 0));
  x.fillStyle = ao; x.fillRect(0, yb - 4, W, 38 * z + 4);
}
function gardenPalms(x, cam, t, P) {
  for (const [X, hh, ph] of PALMS) {
    const [px, py, z] = S(cam, X, BASE - 24), h = hh * z;
    if (px < -400 || px > W + 400) continue;
    const sway = Math.sin(t * 0.8 + ph) * 0.5 + Math.sin(t * 1.9 + ph) * 0.2;
    const trunk = K.mix('#7a5a3c', '#22202e', P.night), leaf = K.mix('#4f6a3a', '#141c26', P.night), leafD = K.shade(leaf, -0.25);
    const tx = px + 14 * z + sway * 6 * z, ty = py - h;
    x.save(); x.lineCap = 'round'; x.strokeStyle = trunk; x.lineWidth = 22 * z;
    x.beginPath(); x.moveTo(px, py); x.quadraticCurveTo(px + 26 * z, py - h * 0.5, tx, ty); x.stroke();
    x.strokeStyle = K.rgba('#000000', 0.22); x.lineWidth = 3 * z;
    for (let k = 1; k < 12; k++) { const u = k / 12, cx = K.lerp(px, tx, u) + Math.sin(u * Math.PI) * 15 * z, cy = K.lerp(py, ty, u); x.beginPath(); x.moveTo(cx - 10 * z, cy); x.lineTo(cx + 10 * z, cy - 4 * z); x.stroke(); }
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
}
function doorLeaf(x, cam, t, Dd, open) {
  const [dx0, dy0, z] = S(cam, Dd.x, BASE - Dd.h), [dx1, dy1] = S(cam, Dd.x + Dd.w, BASE);
  if (dx1 < -50 || dx0 > W + 50) return;
  const w = (dx1 - dx0) * (1 - 0.82 * open), r = (dx1 - dx0) / 2;
  x.save(); x.beginPath(); x.moveTo(dx0, dy1); x.lineTo(dx0, dy0 + r); x.arc(dx0 + r, dy0 + r, r, Math.PI, 0); x.lineTo(dx1, dy1); x.closePath(); x.clip();
  if (open > 0.01) { const g = x.createRadialGradient(dx0 + r, dy1 - r, 10, dx0 + r, dy1 - r, r * 3); g.addColorStop(0, '#6a4428'); g.addColorStop(1, '#22150d'); x.fillStyle = g; x.fillRect(dx0, dy0, dx1 - dx0, dy1 - dy0); }
  x.fillStyle = Dd.col; x.fillRect(dx0, dy0, w, dy1 - dy0);
  x.fillStyle = K.rgba('#000000', 0.12 + 0.3 * open); x.fillRect(dx0, dy0, w, dy1 - dy0);
  x.strokeStyle = K.rgba('#10202a', 0.5); x.lineWidth = 2 * z;
  for (let k = 1; k < 4; k++) { const u = dx0 + (w * k) / 4; x.beginPath(); x.moveTo(u, dy0); x.lineTo(u, dy1); x.stroke(); }
  x.fillStyle = '#d8c08a'; for (const yy of [0.3, 0.55, 0.8]) for (let k = 0; k < 4; k++) { x.beginPath(); x.arc(dx0 + w * (0.15 + k * 0.23), dy0 + (dy1 - dy0) * yy, 2.2 * z, 0, K.TAU); x.fill(); }
  x.fillStyle = '#c9a868'; x.beginPath(); x.arc(dx0 + w * 0.82, dy0 + (dy1 - dy0) * 0.52, 5 * z, 0, K.TAU); x.fill();
  x.restore();
}
function openA(t) {
  if (t > 1.0 && t < 3) return io(t, 1.25, 1.55) * (1 - io(t, 2.2, 2.6));
  if (t > 7.6 && t < 8.8) return io(t, 7.95, 8.15) * (1 - io(t, 8.45, 8.6));
  return 0;
}
function openB(t) {
  if (t > 6.0 && t < 8.0) return io(t, 6.45, 6.8) * (1 - io(t, 7.3, 7.65));
  if (t > 44.5 && t < 46.6) return io(t, 44.9, 45.2) * (1 - io(t, 46.3, 46.55));
  return 0;
}
function sky(ctx, t, P, cam) {
  const hz = cam.hz;
  const g = ctx.createLinearGradient(0, Math.min(0, hz - 1500), 0, hz);
  g.addColorStop(0, P.top); g.addColorStop(0.5, P.mid); g.addColorStop(0.86, P.low); g.addColorStop(1, P.hor);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, Math.max(0, hz + 2));
  ctx.fillStyle = P.hor; ctx.fillRect(0, hz, W, H - hz);
  if (P.star > 0.01) K.stars(ctx, t, { n: 200, y0: 0, y1: hz - 60, a: P.star, seed: 37, ox: -cam.x * 0.02 });
  if (P.moon > 0.01) K.moon(ctx, 860 - cam.x * 0.01, 300, 34, P.moon, { phase: 0.28, side: -1, darkCol: K.mix(P.top, P.mid, 0.4) });
  if (P.sunA > 0.01) {
    const sx = P.sunX * W - cam.x * 0.02 * 0.05, sy = hz - P.sunY;
    K.sun(ctx, sx, sy, 34, P.sunA * K.clamp((hz + 30 - sy) / 120), { col: '#fff4d8', halo: K.mix('#ffd9a0', '#ff9a5a', P.gold) });
  }
  clouds(ctx, t, P, cam);
}
function clouds(ctx, t, P, cam) {
  const hz = cam.hz, w = 2400, h = 820, sc = 1 + (cam.z - 1) * 0.04, y = hz - 230 - h * sc, off = -(((t * 9 + cam.x * 0.04) % w) + w) % w;
  const wn = P.night, wg = P.gold * (1 - wn);
  ctx.save();
  for (const [c, a] of [[CLOUD[0], 0.85 * (1 - wn)], [CLOUD[1], 0.85 * wg], [CLOUD[2], 0.7 * wn]]) {
    if (a <= 0.01) continue;
    ctx.globalAlpha = a;
    for (let x = off; x < W; x += w * sc) ctx.drawImage(c, x, y, w * sc + 1, h * sc);
  }
  ctx.restore();
}
function far(ctx, cam, P) {
  const hz = cam.hz, zp = 1 + (cam.z - 1) * 0.08;
  ctx.fillStyle = P.far; ctx.beginPath(); ctx.moveTo(0, hz + 4);
  for (let sx = 0; sx <= W + 10; sx += 10) { const X = (sx - cam.cx) / zp + cam.x * 0.08; ctx.lineTo(sx, hz - (40 + 90 * K.fbm1(X / 700, 5, 3) + 40 * K.fbm1(X / 210, 6, 2)) * zp); }
  ctx.lineTo(W, hz + 4); ctx.closePath(); ctx.fill();
  K.haze(ctx, hz - 10, 70, P.hazeC, P.hazeA);
  const zp2 = 1 + (cam.z - 1) * 0.22;
  const col = K.mix(P.far, P.mid1, 0.5);
  for (const p of FARP) {
    const sx = cam.cx + (p.X - cam.x * 0.22) * zp2; if (sx < -60 || sx > W + 60) continue;
    palm(ctx, sx, hz + 6, p.h * zp2, 0.6 * Math.sin(p.i), col);
  }
}
function palm(ctx, x, y, h, sway, col, trunkCol) {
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
function midTown(ctx, cam, t, P) {
  const p = 0.5, zp = 1 + (cam.z - 1) * p, base = cam.hz + 30 * zp;
  for (const m of MID) {
    const sx = cam.cx + (m.X - cam.x * p) * zp, w = m.w * zp;
    if (sx + w < -80 || sx > W + 80) continue;
    const col = K.shade(P.mid1, m.k), h = m.h * zp;
    ctx.fillStyle = col;
    if (m.type === 'palm') { palm(ctx, sx, base, h, 0.5 * Math.sin(t * 0.7 + m.i), K.shade(K.mix(P.mid1, '#4a5a3a', 0.25 * (1 - P.night)), m.k), col); continue; }
    ctx.fillRect(sx, base - h, w, h + 4);
    if (m.type === 'minaret') {
      const cxm = sx + w / 2, b0 = base - h, mh = 300 * zp, w0 = 40 * zp, w1 = 30 * zp, lc = K.shade(col, 0.07);
      ctx.fillStyle = lc; ctx.beginPath(); ctx.moveTo(cxm - w0 / 2, b0); ctx.lineTo(cxm - w1 / 2, b0 - mh); ctx.lineTo(cxm + w1 / 2, b0 - mh); ctx.lineTo(cxm + w0 / 2, b0); ctx.closePath(); ctx.fill();
      ctx.fillStyle = K.shade(col, -0.12); ctx.fillRect(cxm + w0 * 0.12, b0 - mh, w0 * 0.38, mh);
      ctx.fillStyle = lc; ctx.fillRect(cxm - w1 / 2 - 12 * zp, b0 - mh - 8 * zp, w1 + 24 * zp, 9 * zp);
      ctx.fillRect(cxm - w1 * 0.38, b0 - mh - 70 * zp, w1 * 0.76, 62 * zp);
      ctx.beginPath(); ctx.moveTo(cxm - w1 * 0.45, b0 - mh - 70 * zp); ctx.quadraticCurveTo(cxm - w1 * 0.4, b0 - mh - 100 * zp, cxm, b0 - mh - 112 * zp); ctx.quadraticCurveTo(cxm + w1 * 0.4, b0 - mh - 100 * zp, cxm + w1 * 0.45, b0 - mh - 70 * zp); ctx.closePath(); ctx.fill();
      ctx.fillStyle = K.mix(K.shade(col, -0.35), '#ffc070', P.win);
      for (const v of [0.25, 0.55]) { ctx.beginPath(); ctx.roundRect(cxm - 3 * zp, b0 - mh * v - 10 * zp, 6 * zp, 18 * zp, [3 * zp, 3 * zp, 0, 0]); ctx.fill(); }
      ctx.fillStyle = col;
    }
    if (m.type === 'dome') { ctx.beginPath(); ctx.ellipse(sx + w / 2, base - h, w * 0.32, w * 0.3, 0, Math.PI, 0); ctx.fill(); }
    for (let u = 4 * zp; u < w - 8 * zp; u += 18 * zp) { ctx.beginPath(); ctx.moveTo(sx + u, base - h); ctx.lineTo(sx + u + 6 * zp, base - h - 12 * zp); ctx.lineTo(sx + u + 12 * zp, base - h); ctx.fill(); }
    const nw = Math.max(1, Math.floor(w / (60 * zp)));
    for (let k = 0; k < nw; k++) {
      const wx = sx + (k + 0.5) * (w / nw), wy = base - h * 0.62, lit = K.rnd(m.i * 7 + k, 91) < 0.5;
      ctx.fillStyle = K.mix(K.shade(col, -0.25), '#ffc070', lit ? P.win : 0); ctx.fillRect(wx - 4 * zp, wy - 8 * zp, 8 * zp, 14 * zp);
      if (lit && P.win > 0.05) K.glow(ctx, wx, wy, 22 * zp, '#ffb860', 0.35 * P.win);
    }
  }
  K.haze(ctx, base - 30 * zp, 90 * zp, P.hazeC, P.hazeA * 0.8);
}
function facades(x, cam) {
  x.imageSmoothingQuality = 'high';
  for (const s of SPR) {
    const [sx, sy, z] = S(cam, s.X0, s.Y0);
    const w = s.w * z, h = s.h * z;
    if (sx > W || sx + w < 0) continue;
    x.drawImage(s.c, sx, sy, w, h);
  }
}
function gradeLayer(col) {
  if (col === '#ffffff') return;
  MSKX.globalCompositeOperation = 'copy'; MSKX.drawImage(TL, 0, 0);
  TLX.globalCompositeOperation = 'multiply'; TLX.fillStyle = col; TLX.fillRect(0, 0, W, H);
  TLX.globalCompositeOperation = 'destination-in'; TLX.drawImage(MSK, 0, 0);
  TLX.globalCompositeOperation = 'source-over';
}
function soft(dst, q, fn) {
  LOX.setTransform(1, 0, 0, 1, 0, 0); LOX.globalAlpha = 1; LOX.globalCompositeOperation = 'source-over'; LOX.clearRect(0, 0, LO.width, LO.height);
  LOX.setTransform(q, 0, 0, q, 0, 0); fn(LOX); LOX.setTransform(1, 0, 0, 1, 0, 0);
  dst.save(); dst.imageSmoothingEnabled = true; dst.imageSmoothingQuality = 'high';
  dst.drawImage(LO, 0, 0, W * q, H * q, 0, 0, W, H); dst.restore();
}
function lights(ctx, cam, t, P) {
  if (P.win > 0.02) {
    for (const w of WINS) {
      const home = w.house === 'homeA' || w.house === 'homeB' || w.house === 'homeC';
      if (!w.lit && !home) continue;
      const [wx, wy, z] = S(cam, w.X, w.Y); if (wx < -100 || wx > W + 100) continue;
      const fl = 0.85 + 0.15 * Math.sin(t * (2 + 3 * w.k) + w.k * 9), on = P.win * (home ? 1 : K.sstep(w.k * 0.6, w.k * 0.6 + 0.3, P.win + 0.25));
      const rw = w.w * z * 0.8, rh = w.h * z * 0.8;
      ctx.save(); ctx.globalAlpha = 0.75 * on * fl; ctx.fillStyle = '#ffc878'; ctx.fillRect(wx - rw / 2, wy - rh / 2, rw, rh); ctx.restore();
      K.glow(ctx, wx, wy, 90 * z, '#ffb25a', 0.4 * on * fl);
    }
  }
  if (P.sunA > 0.05 && P.gold > 0.05) K.glow(ctx, P.sunX * W, cam.hz - P.sunY * 0.6, 900, '#ffcf96', 0.16 * P.gold * P.sunA, 'lighter', 0.8);
}
// a big water jar near the lens (soft focus), for depth in the wide lane shots
const FG = [[-150, 'jar'], [660, 'jar2']];
function foreground(x, cam, t, P) {
  const p = 1.35, k = cam.z * 1.45, night = P.night;
  soft(x, 0.33, (c) => {
    for (const [X, kind] of FG) {
      const sx = cam.cx + (X - cam.x * p) * k, by = H + 60, sz = kind === 'jar2' ? 0.8 : 1;
      if (sx < -320 || sx > W + 320) continue;
      const g = c.createRadialGradient(sx - 50 * sz, by - 200 * sz, 20, sx, by - 130 * sz, 200 * sz);
      g.addColorStop(0, K.shade(K.mix('#b06a40', '#1a1a2a', night), 0.1)); g.addColorStop(1, K.mix('#5a3020', '#0c0c16', night));
      c.fillStyle = g; c.beginPath(); c.ellipse(sx, by - 130 * sz, 135 * sz, 170 * sz, 0, 0, K.TAU); c.fill();
      c.fillRect(sx - 46 * sz, by - 330 * sz, 92 * sz, 60 * sz);
      c.fillStyle = K.shade(K.mix('#b06a40', '#1a1a2a', night), -0.1); c.beginPath(); c.ellipse(sx, by - 330 * sz, 58 * sz, 14 * sz, 0, 0, K.TAU); c.fill();
    }
  });
}
// birds crossing the sky (screen space)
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

// ------------------------------------------------------------------ rendering one view of the lane at time t
function renderShot(ctx, t, cam, o = {}) {
  const P = (o.pal || PALS.after)(t); CUR_T = t; CHAND = null; NHAND = null;
  sky(ctx, t, P, cam);
  far(ctx, cam, P); midTown(ctx, cam, t, P);
  const x = TLX;
  x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, W, H);
  ground(x, cam, t, P); gardenPalms(x, cam, t, P); facades(x, cam); doorLeaf(x, cam, t, ADOOR, openA(t)); doorLeaf(x, cam, t, BDOOR, openB(t));
  const items = [];
  if (STREET_ON(t)) for (const p of PASSERS) items.push(passerState(p, t));
  if (t >= 12.6 && t < 17.4) items.push({ prop: (c, cm) => fastTray(c, cm, t), Y: TRAY1.Y });
  if (t >= 46.6) items.push({ prop: (c, cm) => sufra(c, cm, t), Y: SUFRA.Y });
  if (o.group) items.push(...groupStates(t));
  for (const f of [stateA, stateB, stateC, stateN]) { const a = f(t); if (a.on) items.push(a); }
  items.sort((p, q) => p.Y - q.Y);
  for (const a of items) { if (a.prop) a.prop(x, cam); else drawActor(x, cam, a, P); }
  coinsFx(x, t, cam.z);
  if (o.fg) foreground(x, cam, t, P);
  if (P.dust > 0.02) K.motes(x, t, { n: 46, y0: 300, y1: 1800, col: '#fff0d0', a: 0.35 * P.dust, r: [1.2, 3.2], rise: 6, seed: 23, sway: 60 });
  gradeLayer(K.mix('#ffffff', P.grade, 1));
  ctx.drawImage(TL, 0, 0);
  lights(ctx, cam, t, P);
}
// the night roof: he stands in prayer on a reed mat; the town below, its windows lit; the moon; a small clay lamp
const EARS = [[0.05, -0.9], [0.08, -0.9]], CHEST2 = [[0.08, -0.62], [0.1, -0.63]], KNEES = [[0.1, -0.3], [0.12, -0.31]];
function standPray(tk, fold, ruku, tb) {
  let hf = mixP(REST[0], EARS[0], tk), hn = mixP(REST[1], EARS[1], tk);
  hf = mixP(hf, CHEST2[0], fold * (1 - tk)); hn = mixP(hn, CHEST2[1], fold * (1 - tk));
  hf = mixP(hf, KNEES[0], ruku); hn = mixP(hn, KNEES[1], ruku);
  return K.standPose({ lean: 1.2 * ruku, hands: [hf, hn], headTilt: -0.05 * tk + 0.12 * ruku + 0.05 * fold * (1 - ruku) + 0.006 * Math.sin(tb * 1.9) });
}
function renderRoof(ctx, t, cam) {
  const P = { ...TOD.night, win: 0.9 }; CUR_T = t;
  sky(ctx, t, P, cam);
  far(ctx, cam, P); midTown(ctx, cam, t, P);
  const [x0, yR, z] = S(cam, 0, GY);
  // the parapet at the back of the roof
  const yP = S(cam, 0, GY - 70)[1], hP = 86 * z;
  ctx.fillStyle = '#3c3e62'; ctx.fillRect(0, yP - hP, W, hP + 4);
  ctx.fillStyle = '#4c4f76'; ctx.fillRect(0, yP - hP, W, 8 * z);
  for (let u = -((cam.x * z) % (60 * z)); u < W; u += 60 * z) { ctx.fillStyle = '#34365a'; ctx.fillRect(u, yP - hP + 8 * z, 3 * z, hP - 8 * z); }
  // the roof (plaster in moonlight)
  const g = ctx.createLinearGradient(0, yP, 0, H); g.addColorStop(0, '#4a4c70'); g.addColorStop(0.4, '#3e4064'); g.addColorStop(1, '#24263e');
  ctx.fillStyle = g; ctx.fillRect(0, yP, W, H - yP);
  // a small clay lamp on the parapet (it flickers)
  const [lx] = S(cam, 250, GY), ly = yP - hP, fl = 0.85 + 0.1 * Math.sin(t * 9) + 0.05 * Math.sin(t * 17);
  ctx.fillStyle = '#8a5a34'; ctx.beginPath(); ctx.ellipse(lx, ly - 6 * z, 22 * z, 8 * z, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = '#ffd890'; ctx.beginPath(); ctx.ellipse(lx + 14 * z, ly - 16 * z - 3 * z * fl, 4 * z, 9 * z * fl, 0, 0, K.TAU); ctx.fill();
  K.glow(ctx, lx + 14 * z, ly - 18 * z, 300 * z, '#ffb060', 0.34 * fl);
  // the reed mat
  const [m0] = S(cam, -110, GY), [m1] = S(cam, 170, GY);
  ctx.fillStyle = '#8a7a58'; ctx.beginPath(); ctx.moveTo(m0, yR + 6 * z); ctx.lineTo(m1, yR + 6 * z); ctx.lineTo(m1 + 14 * z, yR + 22 * z); ctx.lineTo(m0 - 14 * z, yR + 22 * z); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = K.rgba('#3a3020', 0.4); ctx.lineWidth = 1.5 * z; for (let k = 1; k < 4; k++) { const yy = yR + 6 * z + k * 4 * z; ctx.beginPath(); ctx.moveTo(m0, yy); ctx.lineTo(m1, yy); ctx.stroke(); }
  // he prays: the takbir, standing, bowing, rising
  const tk = pulse(t, 17.0, 17.3, 17.5, 17.85), fold = io(t, 17.5, 17.85) * (1 - io(t, 18.6, 18.9)), ruku = io(t, 18.6, 19.15) * (1 - io(t, 19.75, 20.25));
  const pose = t < 17.0 ? K.standPose({ hands: REST, headTilt: 0.08 + breathe(t) }) : standPray(tk, fold, ruku, t);
  const light = { dir: 1, rim: '#ffc078', rimA: 0.85, rimW: 0.014, key: '#ffb070', keyA: 0.26, shadow: '#0a0c1e', amb: '#141a3a', ambA: 0.2, tex: 0.1 };
  K.figure(ctx, x0, yR, MH * z, 1, pose, LOOK.C, light, { shadowA: 0.5 });
  K.motes(ctx, t, { n: 16, y0: 700, y1: 1500, col: '#ffd8a0', a: 0.16, r: [1, 2.4], rise: 5, seed: 41, sway: 30 });
}

// ------------------------------------------------------------------ shots (cameras)
function camLane(c) { c.hz = c.hy + (-40 - c.y) * c.z; return c; }
const SH = {
  // cover: a moment of the reconciliation (the two hands joined under his)
  cover: (t) => camLane(look(440 + 6 * t, GY, 1.75 + 0.03 * t, 1720)),
  // the hook: the morning lane, the broken greeting
  hook: (t) => camLane(look(kk(t, [[1.0, 190], [8.8, 235]]), GY, kk(t, [[1.0, 1.1], [8.8, 1.22]]), 1600)),
  // the town in the morning
  town: (t) => camLane(look(kk(t, [[8.4, 760], [13.6, 1160]]), GY, kk(t, [[8.4, 0.76], [13.6, 0.82]]), 1530)),
  // fasting, sunset
  fast: (t) => camLane(look(kk(t, [[12.8, 2058], [17.2, 2068]]), GY - 0.3 * MH, kk(t, [[12.8, 1.82], [17.2, 2.0]]), 1330)),
  // the night roof
  roof: (t) => camLane(look(kk(t, [[16.4, 40], [20.8, 56]]), GY - 0.4 * MH, kk(t, [[16.4, 1.7], [20.8, 1.86]]), 1240)),
  // charity: the walk, the coins
  give: (t) => camLane(look(kk(t, [[20.0, 150], [22.0, 230], [24.8, 240]]), GY - 0.3 * MH, kk(t, [[20.0, 1.35], [24.8, 1.45]]), 1370)),
  giveClose: (t) => camLane(look(kk(t, [[22.0, 214], [23.2, 222]]), NPALM.Y, kk(t, [[22.0, 3.0], [23.2, 3.2]]), 1080)),
  // the group of men, two facing two (centred: nobody at the frame edge)
  group: (t) => camLane(look(kk(t, [[24.0, -1050], [28.0, -1070]]), GY - 0.3 * MH, kk(t, [[24.0, 1.42], [28.0, 1.5]]), 1360)),
  // golden afternoon: the two at their doors; the peacemaker walks up and stops between them
  lane: (t) => camLane(look(kk(t, [[27.2, 160], [31.3, 230], [33.6, 240]]), GY, kk(t, [[27.2, 0.8], [31.3, 0.9], [33.6, 1.0]]), 1520)),
  // he goes to the first man
  toA: (t) => camLane(look(kk(t, [[33.4, 150], [34.6, 0], [37.0, -10]]), GY - 0.35 * MH, kk(t, [[33.4, 1.4], [37.0, 1.55]]), 1340)),
  // he walks him to the other
  walk: (t) => camLane(look(kk(t, [[37.0, 60], [39.0, 330], [40.9, 360]]), GY - 0.3 * MH, kk(t, [[37.0, 1.3], [40.9, 1.38]]), 1370)),
  // close: the hands brought together
  hands: (t) => camLane(look(kk(t, [[40.9, 408], [42.8, 416]]), JY, kk(t, [[40.9, 3.3], [42.8, 3.55]]), 1130)),
  // medium: the handshake, the hand on the shoulder; the tray
  after: (t) => camLane(look(kk(t, [[42.8, 440], [46.6, 520]]), GY - 0.3 * MH, kk(t, [[42.8, 1.4], [46.6, 1.3]]), 1380)),
  // the meal
  meal: (t) => camLane(look(kk(t, [[46.2, 515], [49.4, 525]]), GY - 0.2 * MH, kk(t, [[46.2, 1.6], [49.4, 1.7]]), 1420)),
  // wide: the camera pulls back and rises over the lane to the dusk
  wide: (t) => camLane(look(kk(t, [[48.6, 520], [67.0, 430]]), kk(t, [[48.6, GY - 0.2 * MH], [58.0, GY - 0.9 * MH], [67.0, GY - 1.1 * MH]]), kk(t, [[48.6, 1.3], [56.0, 0.82], [67.0, 0.74]]), kk(t, [[48.6, 1420], [58.0, 1300], [67.0, 1280]]))),
};
const lane = (k, o = {}) => (ctx, t) => renderShot(ctx, t, SH[k](t), { ...o, pal: PALS[SHOT_PAL[k]] });
const SHOTS = [
  [0, (ctx, t) => renderShot(ctx, 40.9 + 0.1 * t, SH.cover(t), { pal: PALS.after }), 0],
  [1.0, lane('hook'), 0.8],
  [8.8, (ctx, t) => { renderShot(ctx, t, SH.town(t), { pal: PALS.town }); flock(ctx, t, 9.0, 520, 1); }, 0.9],
  [13.2, lane('fast'), 0.8],
  [16.8, (ctx, t) => renderRoof(ctx, t, SH.roof(t)), 0.8],
  [20.4, lane('give'), 0.8],
  [22.0, lane('giveClose'), 0],
  [23.2, lane('give'), 0],
  [24.4, lane('group', { group: true }), 0.7],
  [27.6, lane('lane', { fg: 1 }), 0.9],
  [33.4, lane('toA'), 0],
  [37.0, lane('walk'), 0],
  [40.9, lane('hands'), 0],
  [42.8, lane('after'), 0],
  [46.6, lane('meal'), 0],
  [49.0, (ctx, t) => { renderShot(ctx, t, SH.wide(t), { pal: PALS.wide }); flock(ctx, t, 56.0, 380, -1, 8, 9); }, 0.9],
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

// ------------------------------------------------------------------ captions: the Prophet's words at the top centre, attached
// to no figure (the question builds up: the three words in a row under it); «قالوا: بلى» above the group of men
const STACK = { c1: [W / 2, 400], c2: [W / 2 + 270, 540], c3: [W / 2, 540], c4: [W / 2 - 270, 540], c6: [W / 2, 400], c7: [W / 2, 522] };
function labelAt(key, t) {
  if (STACK[key]) return STACK[key];
  if (key === 'c5') {
    const cam = SH.group(t), a = S(cam, GPOS[0][0], GY), b = S(cam, GPOS[3][0], GY);
    return [(a[0] + b[0]) / 2, a[1] - 1.0 * MH * a[2] - 40];
  }
  return null;
}

// ------------------------------------------------------------------ time map (pipeline/vo_retime.py)
// The voice-over needs more time on some lines: the shots play slower between those caption starts.
// Pairs [new time, old time]; the shots keep their old times, the captions and sounds (scene json) use the new ones.
const __TW = [[0.000, 0.000], [13.600, 13.600], [17.667, 17.200], [67.467, 67.000]];
let __TN = 0;
function __tw(t) {
  for (let i = 1; i < __TW.length; i++) if (t <= __TW[i][0]) {
    const [n0, o0] = __TW[i - 1], [n1, o1] = __TW[i];
    return n1 > n0 ? o0 + (t - n0) * (o1 - o0) / (n1 - n0) : o0;
  }
  return t - (__TW[__TW.length - 1][0] - __TW[__TW.length - 1][1]);
}
function __twDraw(ctx, t, K) { __TN = t; return draw(ctx, __tw(t), K); }

export default {
  style: 'story_peace', setup, draw: __twDraw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 220, bottom: 880 }, hookBias: 0.1,
  endRegion: { top: 240, bottom: 1180 }, endBias: 0.25,
  scrim: 0.36, vignette: 0.5, grain: 0.045,
};
