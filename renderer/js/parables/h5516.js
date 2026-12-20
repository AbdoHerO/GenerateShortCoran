// h5516 «من قال: سبحان الله وبحمده، في يوم مائة مرة، حطت خطاياه وإن كانت مثل زبد البحر» : STYLE "night_house" (r06).
// A painted house at night by the sea; inside, a faceless man kneels in remembrance with a warm lamp beside him. A
// counter runs ١ -> ١٠٠ (the hadith's «مِائَةَ مَرَّةٍ»: the label under it is cut from the hadith). Then the camera pulls
// back: the house stands on a rock in the sea, and the foam on the waves (the hadith's own image, «زَبَدِ الْبَحْرِ»)
// dissolves and drifts away. No light rising to the sky, nothing for the unseen: only the room, the sea and its foam.
const MH = 380, GY = 300, HW = 820, HH = 640;
let K, D, SKY, HOUSE, CNT;

function setup(k, d) {
  K = k; D = d;
  CNT = D.counter || { from: 1, to: 100, start: 4.6, end: 10.6 };
  SKY = [K.paintSky({ w: 2160, h: 1500, stops: [[0, '#0d1030'], [0.4, '#1e2148'], [0.75, '#34305a'], [1, '#463a62']], seed: 17, paint: 1, dabs: 1.2, jitter: 0.12, vary: 0.14,
    clouds: { y0: 0.1, y1: 0.7, cover: 0.45, col: '#2a2a50', lit: '#5a5582', litBottom: 0.6, sx: 520, sy: 80, alpha: 0.8 } })];
  HOUSE = K.paintHouse({ w: HW, h: HH, wall: '#6a3e3c', wallD: '#3c2430', wood: '#a8643a', roof: '#4a2b2e', rug: '#7b2f2c', win: '#2c3170', seed: 41 });
}

// the count at time t (accelerates: slow first counts, then faster)
const PW = 0.62;
function countAt(t) {
  const u = K.clamp((t - CNT.start) / (CNT.end - CNT.start));
  return K.clamp(CNT.from + (CNT.to - CNT.from) * Math.pow(u, 1 / PW), CNT.from, CNT.to);
}

function camAt(t) {
  const cam = K.makeCam();
  cam.x = K.keys(t, [[0, 0], [9.9, 0], [12.7, 300], [22, 360]]);
  cam.z = K.keys(t, [[0, 1.16], [1, 1.16], [9.9, 1.26], [12.7, 0.46], [22, 0.4]]);
  cam.hy = K.keys(t, [[0, 1150], [9.9, 1130], [12.7, 1130], [22, 1140]]);
  cam.y = K.keys(t, [[0, 0], [9.9, 0], [12.7, -120]]);
  return cam;
}

function draw(ctx, t) {
  const cam = camAt(t);
  K.drawSky(ctx, SKY, 0, { drift: t * 5 + cam.x * 0.02, y: cam.hy + 20 - 1500, h: 1500 });
  K.stars(ctx, t, { n: 150, y0: 30, y1: cam.hy - 80, a: 0.9, seed: 21 });
  const mx = 965 - cam.x * 0.05, my = cam.hy - 150;
  K.moon(ctx, mx, my, 38, 1, { phase: 0.22, side: 1, darkCol: '#1c1f44' });
  sea(ctx, cam, t, mx);
  rock(ctx, cam, t);
  house(ctx, cam, t);
  K.motes(ctx, t, { n: 24, y0: 600, y1: 1600, col: '#ffd9a0', a: 0.25, r: [1, 2.6], rise: 8, seed: 31 });
}

// the sea: perspective rows of waves; the foam on them dissolves after the hundredth praise
const ROWS = 40;
function sea(ctx, cam, t, moonX) {
  const top = cam.hy + (8 - cam.y * 0.02) * cam.z;
  const g = ctx.createLinearGradient(0, top, 0, K.H);
  g.addColorStop(0, '#2b2c58'); g.addColorStop(0.15, '#1a1c44'); g.addColorStop(1, '#070a1e');
  ctx.fillStyle = g; ctx.fillRect(0, top, K.W, K.H - top);
  // moonlight on the water
  for (let i = 0; i < 70; i++) {
    const u = K.rnd(i, 70), y = top + Math.pow(u, 1.6) * (K.H - top), w = (8 + 60 * u) * (0.5 + 0.5 * Math.sin(t * 1.5 + i)), x = moonX + (K.rnd(i, 71) - 0.5) * (40 + 260 * u);
    ctx.fillStyle = `rgba(230,225,255,${0.12 + 0.2 * (1 - u)})`; ctx.fillRect(x - w / 2, y, w, 1.5 + 2 * u);
  }
  for (let r = 0; r < ROWS; r++) {
    const u = (r + 0.5) / ROWS, Y = 20 + 2400 * u * u, [, sy, z] = K.proj(cam, 0, Y, 1);
    if (sy < top - 4 || sy > K.H + 20) continue;
    const persp = 0.25 + 1.4 * u, sw = 3000 * (0.4 + u);
    const wy = (sx) => sy + Math.sin(sx * 0.011 / persp + t * 1.1 + r * 1.7) * 4 * persp * z + Math.sin(sx * 0.031 / persp - t * 0.7 + r) * 1.5 * persp * z;
    // broken wave highlights (they stay)
    ctx.strokeStyle = `rgba(120,130,205,${0.06 + 0.1 * u})`; ctx.lineWidth = (1 + 1.6 * u) * z; ctx.lineCap = 'round';
    for (let j = 0; j < 7; j++) {
      const id = r * 17 + j, c = ((K.rnd(id, 60) * (K.W + 400) + t * 8 * persp) % (K.W + 400)) - 200, L = (60 + 160 * K.rnd(id, 61)) * persp * z;
      ctx.beginPath(); for (let k = 0; k <= 6; k++) { const xx = c - L / 2 + (L * k) / 6; k ? ctx.lineTo(xx, wy(xx)) : ctx.moveTo(xx, wy(xx)); } ctx.stroke();
    }
    // foam on the crests: clusters of short white strokes
    const n = 18;
    for (let j = 0; j < n; j++) {
      const id = r * 31 + j, X0 = (K.rnd(id, 80) - 0.5) * sw + cam.x * (1 - 0.3 * u), drift = t * (5 + 9 * K.rnd(id, 81));
      const X = X0 + drift, [sx] = K.proj(cam, X, Y, 1);
      if (sx < -220 || sx > K.W + 220) continue;
      // after the hundredth praise the foam dissolves: near the house first, the far sea last
      const dist = Math.hypot(X, (Y - GY) * 1.4), tv = 12.6 + 2.0 * K.clamp(dist / 2600) + 0.5 * K.rnd(id, 82);
      const fade = 1 - K.ease.inOutSine(K.prog(t, tv, tv + 0.9));
      const len = (70 + 170 * K.rnd(id, 83)) * persp * z;
      const a = (0.55 + 0.4 * K.rnd(id, 84)) * fade * (0.8 + 0.2 * Math.sin(t * 1.7 + id));
      if (a > 0.01) {
        ctx.lineCap = 'round';
        for (let k = 0; k < 6; k++) {
          const o = (K.rnd(id, 100 + k) - 0.5) * len, l = len * (0.15 + 0.3 * K.rnd(id, 110 + k)), dy = (K.rnd(id, 120 + k) - 0.3) * 5 * persp * z;
          const x0 = sx + o, y0 = wy(x0) - 2 * z + dy;
          ctx.strokeStyle = `rgba(240,242,255,${a * (0.5 + 0.5 * K.rnd(id, 130 + k))})`; ctx.lineWidth = Math.max(1.4, (2.6 + 6 * u) * z * (0.6 + 0.6 * K.rnd(id, 140 + k)));
          ctx.beginPath(); ctx.moveTo(x0 - l / 2, y0); ctx.quadraticCurveTo(x0, y0 - 2 * persp * z, x0 + l / 2, y0 + 1); ctx.stroke();
        }
        K.glow(ctx, sx, wy(sx), len * 0.6, '#cfd6ff', a * 0.22, 'lighter', 0.35);
      }
      // as it goes: a few glints lift off and fade
      const gp = K.prog(t, tv, tv + 1.4);
      if (gp > 0 && gp < 1) for (let k = 0; k < 3; k++) {
        const gx = sx + (K.rnd(id, 90 + k) - 0.5) * len, gy = wy(gx) - gp * (14 + 18 * k) * z;
        K.glow(ctx, gx, gy, (6 + 6 * u) * z + 2, '#e8ecff', 0.5 * Math.sin(Math.PI * gp));
      }
    }
  }
}
function rock(ctx, cam, t) {
  const pts = [];
  for (let i = 0; i <= 40; i++) {
    const u = i / 40, X = -760 + 1520 * u, edge = Math.min(u, 1 - u);
    const Y = GY - 6 + 70 * (1 - K.smooth(K.clamp(edge * 4))) + 18 * K.fbm1(u * 9, 5, 3);
    pts.push(K.proj(cam, X, Y, 1));
  }
  const base = K.proj(cam, 0, GY + 95, 1)[1];
  ctx.fillStyle = '#16131f'; ctx.beginPath(); ctx.moveTo(pts[0][0], base);
  for (const p of pts) ctx.lineTo(p[0], p[1]);
  ctx.lineTo(pts[pts.length - 1][0], base); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(150,150,210,0.35)'; ctx.lineWidth = 2; ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.stroke();
  // surf at the foot of the rock (foam too: it goes with the rest)
  const fade = 1 - K.ease.inOutSine(K.prog(t, 12.5, 13.4));
  for (let i = 0; i < 18; i++) {
    const X = -780 + i * 92 + Math.sin(t * 1.3 + i) * 10, [sx, sy, z] = K.proj(cam, X, GY + 92 + Math.sin(t * 2 + i) * 4, 1);
    ctx.strokeStyle = `rgba(235,238,255,${0.45 * fade})`; ctx.lineWidth = 4 * z; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(sx - 36 * z, sy); ctx.quadraticCurveTo(sx, sy - 6 * z, sx + 36 * z, sy); ctx.stroke();
  }
}
function house(ctx, cam, t) {
  const A = HOUSE.anchors, [ox, oy, z] = K.proj(cam, -HW / 2, GY - A.floorY, 1);
  const L = (p) => [ox + p[0] * z, oy + p[1] * z];
  // the lamp-lit interior glow (behind the painted frame's beams: drawn after the walls, additive)
  ctx.drawImage(HOUSE.c, ox, oy, HW * z, HH * z);
  const pulse = 0.9 + 0.05 * Math.sin(t * 7) + 0.03 * Math.sin(t * 13 + 1);
  // a soft beat of light with each praise
  const n = countAt(t), beat = t > CNT.start && t < CNT.end + 0.4 ? Math.pow(1 - (n % 1), 3) * 0.25 : 0;
  const man = L([HW * 0.36, A.floorY]), lamp = L([HW * 0.53, A.floorY - 18]);
  K.glow(ctx, man[0] + 40 * z, man[1] - 120 * z, 420 * z, '#ffb867', (0.34 + beat) * pulse);
  // oil lamp on the floor
  ctx.fillStyle = '#8a5a2a'; ctx.beginPath(); ctx.ellipse(lamp[0], lamp[1] + 10 * z, 20 * z, 8 * z, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = '#b07a3a'; ctx.beginPath(); ctx.ellipse(lamp[0], lamp[1] + 6 * z, 14 * z, 6 * z, 0, 0, K.TAU); ctx.fill();
  const fh = (16 + 3 * Math.sin(t * 9)) * z;
  ctx.fillStyle = '#ffe7a8'; ctx.beginPath(); ctx.moveTo(lamp[0] - 5 * z, lamp[1]); ctx.quadraticCurveTo(lamp[0], lamp[1] - fh * 1.4, lamp[0] + 5 * z, lamp[1]); ctx.closePath(); ctx.fill();
  K.glow(ctx, lamp[0], lamp[1] - 8 * z, 90 * z, '#ffc870', 0.7 * pulse);
  // the man kneels in remembrance, facing right; his right hand counts on his fingers
  const tick = t > CNT.start && t < CNT.end ? Math.sin((n % 1) * Math.PI) * 0.012 : 0;
  const pose = K.kneelPose({ lean: 0.08, headTilt: 0.16, hands: [[0.12, -0.21], [0.15, -0.23 - tick]] });
  K.figure(ctx, man[0], man[1], MH * z, 1, pose, { skin: '#c79a74', beard: '#3a2a20', robe: '#e9c98a', wrap: '#f3ecdc', wrapStyle: 'turban' },
    { dir: 1, rim: '#ffc66e', rimA: 0.8, key: '#ffe0a8', keyA: 0.25, amb: '#3a2440', ambA: 0.12 }, { shadowA: 0.35 });
  // the window keeps a few twinkling stars
  const [wx, wy, ww, wh] = A.win, wp = L([wx + ww / 2, wy + wh * 0.4]);
  K.glow(ctx, wp[0], wp[1], 40 * z, '#c8d0ff', 0.15 + 0.05 * Math.sin(t * 2));
}

// the counter sits in the sky above the house; its label (cut from the hadith) right under it
function drawCounter(ctx, t) {
  const a = K.env(t, CNT.start - 0.2, CNT.end + 1.2, 0.5, 0.6);
  if (a <= 0.01) return;
  const n = countAt(t);
  K.glow(ctx, K.W / 2, 560, 260, '#ffcf80', 0.12 * a);
  K.counter(ctx, K.W / 2, 610, n, { size: 150, col: '#f6d48c', a, roll: true });
}

function labelAt(key, t) {
  if (key === 'times') return [K.W / 2, 735];
  if (key === 'foam') { const cam = camAt(t), [, sy] = K.proj(cam, 0, 900, 1); return [K.W / 2 + 160, Math.min(1560, sy)]; }
  return null;
}

// ------------------------------------------------------------------ time map (pipeline/vo_retime.py)
// The voice-over needs more time on some lines: the shots play slower between those caption starts.
// Pairs [new time, old time]; the shots keep their old times, the captions and sounds (scene json) use the new ones.
const __TW = [[0.000, 0.000], [1.050, 1.050], [6.186, 4.600], [23.586, 22.000]];
let __TN = 0;
function __tw(t) {
  for (let i = 1; i < __TW.length; i++) if (t <= __TW[i][0]) {
    const [n0, o0] = __TW[i - 1], [n1, o1] = __TW[i];
    return n1 > n0 ? o0 + (t - n0) * (o1 - o0) / (n1 - n0) : o0;
  }
  return t - (__TW[__TW.length - 1][0] - __TW[__TW.length - 1][1]);
}
function __drawAll(ctx, t) { draw(ctx, t); drawCounter(ctx, t); }
function __twDraw(ctx, t, K) { __TN = t; return __drawAll(ctx, __tw(t), K); }

export default {
  style: 'night_house', setup, labelAt,
  draw: __twDraw,
  labelStyle: 'plain', labelHalo: 0.35,
  hookRegion: { top: 250, bottom: 820 }, hookBias: 0.1,
  endRegion: { top: 240, bottom: 1060 }, endBias: 0.25,
  scrim: 0.3, vignette: 0.6, grain: 0.05,
};
